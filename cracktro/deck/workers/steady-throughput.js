// Particle animation for the steady-throughput slide. Cracktro's built-in PDE engine supplies the traffic states.
"use strict";
function simWorker(self) {
  const N = 300, W = 8;
  let K = 475, LPX = 1480, RAMPS = [], GAP = 0.0095, GAP_PX = 14, CAR_V = 0.4;

  function road() {
    return {
      t: 0, seed: 20261215, density: new Float64Array(N), momentum: new Float64Array(N),
      cumIn: 0, thr: 0, speed: 0, metered: false, arrived: [0, 0, 0], merged: [0, 0, 0],
      queue: [0, 0, 0], meter: [0, 0, 0], signalAt: [-Infinity, -Infinity, -Infinity],
      cars: [], spawned: 0, ramp: [[], [], []], rspawn: [0, 0, 0], released: [0, 0, 0],
    };
  }

  const rnd = s => { s.seed = (Math.imul(s.seed, 1664525) + 1013904223) >>> 0; return s.seed / 4294967296; };
  const vAt = (s, x) => {
    const f = Math.max(0, Math.min(N - 1.001, x * N - 0.5)), i = Math.floor(f), u = f - i;
    const v0 = s.momentum[i] / s.density[i], v1 = s.momentum[i + 1] / s.density[i + 1];
    return Math.max(0, Math.min(1, v0 + (v1 - v0) * u));
  };

  function particles(s, h) {
    const lanes = [[], [], [], []];
    for (const c of s.cars) lanes[c.lane].push(c);
    for (const l of lanes) l.sort((a, b) => b.x - a.x);
    const gapOk = (l, x, g) => { for (const c of lanes[l]) if (Math.abs(c.x - x) < g) return false; return true; };
    while (K * s.cumIn > s.spawned + 1) {
      let best = -1, room = GAP;
      for (let l = 0; l < 3; l++) { const tail = lanes[l].length ? lanes[l][lanes[l].length - 1].x : 1; if (tail >= room) { room = tail; best = l; } }
      if (best < 0) break;
      const c = { x: 0, lane: best, ly: best, v: vAt(s, 0) };
      s.cars.push(c); lanes[best].push(c); s.spawned++;
    }
    for (let l = 0; l < 4; l++) {
      const list = lanes[l];
      for (let j = 0; j < list.length; j++) {
        const c = list[j], lead = list[j - 1];
        let nx = c.x + vAt(s, c.x) * h;
        if (lead) nx = Math.min(nx, lead.x - GAP);
        nx = Math.max(nx, c.x);
        c.v = (nx - c.x) / h;
        c.x = nx;
      }
    }
    for (const c of s.cars) {
      if (c.lane === 3) {
        const k = c.ramp, end = RAMPS[k].gore + W / N + 40 / LPX;
        if ((c.x >= RAMPS[k].gore && gapOk(2, c.x, GAP * 0.9)) || c.x >= end) c.lane = 2;
      } else if (rnd(s) < h * 0.5) {
        const to = c.lane + (rnd(s) < 0.5 ? -1 : 1);
        if (to >= 0 && to <= 2 && gapOk(to, c.x, GAP * 1.4)) c.lane = to;
      }
      const d = c.lane - c.ly;
      c.ly += Math.sign(d) * Math.min(Math.abs(d), h * 5);
    }
    s.cars = s.cars.filter(c => c.x < 1.01);
    for (let k = 0; k < 3; k++) {
      const list = s.ramp[k], R = RAMPS[k], hold = s.metered ? R.stop : R.len;
      while (K * s.arrived[k] > s.rspawn[k] + 1 && (!list.length || list[list.length - 1].s >= GAP_PX)) {
        list.push({ s: 0, v: CAR_V, rel: false });
        s.rspawn[k]++;
      }
      while (K * s.merged[k] > s.released[k] + 1) {
        const c = list.find(c => !c.rel);
        if (!c) break;
        c.rel = true; s.released[k]++; s.signalAt[k] = s.t;
      }
      for (let j = 0; j < list.length; j++) {
        const c = list[j], lead = list[j - 1];
        let ns = c.s + CAR_V * LPX * h;
        if (lead) ns = Math.min(ns, lead.s - GAP_PX);
        if (!c.rel) ns = Math.min(ns, hold);
        ns = Math.max(ns, c.s);
        c.v = (ns - c.s) / (LPX * h);
        c.s = ns;
      }
      while (list.length && list[0].s >= R.len) {
        list.shift();
        s.cars.push({ x: R.gore, lane: 3, ly: 3, v: CAR_V, ramp: k });
      }
    }
  }

  function update(s, state, time) {
    const density = state.fields.find(field => field.name === "density");
    const momentum = state.fields.find(field => field.name === "momentum");
    if (!density || !momentum || !state.traffic) throw new Error("PDE traffic snapshot is incomplete");
    const traffic = state.traffic;
    const previousMerged = s.merged;
    s.density = density.values;
    s.momentum = momentum.values;
    s.cumIn = density.inlet;
    s.thr = traffic.throughput;
    s.speed = traffic.speed;
    s.metered = traffic.metered;
    s.arrived = traffic.ramps.map(r => r.arrived);
    s.merged = traffic.ramps.map(r => r.merged);
    s.queue = traffic.ramps.map(r => r.queue);
    s.meter = traffic.ramps.map(r => r.meter);

    let remaining = Math.max(0, time - s.t);
    while (remaining > 1e-9) {
      const h = Math.min(0.01, remaining);
      particles(s, h);
      remaining -= h;
    }
    s.t = time;
    s.merged.forEach((value, k) => {
      if (value > previousMerged[k]) s.signalAt[k] = time;
    });
  }

  function snapshot(s) {
    const cars = new Float32Array(s.cars.length * 3);
    s.cars.forEach((c, i) => { cars[i * 3] = c.x; cars[i * 3 + 1] = c.ly; cars[i * 3 + 2] = c.v; });
    const rc = [];
    s.ramp.forEach((list, k) => list.forEach(c => rc.push(k, c.s, c.v, c.rel ? 0 : 1)));
    const ramps = new Float32Array(rc);
    const waiting = s.queue.map(n => Math.max(0, Math.round(K * n)));
    const hidden = s.arrived.map((n, k) => Math.max(0, Math.floor(K * n - s.rspawn[k])));
    const green = s.signalAt.map(at => s.metered && s.t - at < 0.06);
    return { thr: s.thr, speed: s.speed, cars, ramps, waiting, hidden, green };
  }

  let roads = null;
  const post = () => self.postMessage({ t: roads[0].t, roads: roads.map(snapshot) });
  self.onmessage = event => {
    const message = event.data;
    if (message.type === "init") {
      K = message.K; LPX = message.LPX; GAP = message.gap; GAP_PX = message.gapPx;
      RAMPS = message.ramps;
      roads = [road(), road()];
    } else if (message.type === "frame" && roads) {
      roads.forEach((s, i) => update(s, message.roads[i], message.t));
      post();
    }
  };
}
simWorker(self);
