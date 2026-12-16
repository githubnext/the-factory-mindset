// Web Worker for the steady-throughput slide: integrates the traffic PDE and moves the particles, posting snapshots
// back to deck/steady-throughput.js, which only draws them.
"use strict";
function simWorker(self) {
  // Nondimensional units: road length 1, free speed 1, jam density 1. Momentum equation in conservative form:
  //   rho_t + q_x = S                         (q = rho v; S: on-ramp inflow)
  //   q_t + (q v + c0^2 rho)_x = nu q_xx + rho (Ve(rho) - v) / tau + S v_ramp
  const N = 300, DX = 1 / N, W = 8;
  let C0 = 0.27, C2 = C0 * C0, NU = 0.003, RC = 0.25, RW = 0.06;
  let TAU = 0.6, V_RAMP = 0.25, QIN = 0.077, DEM = 0.016, CYC = 3, DUTY = 0.2, TARGET = 0.19, FREE_RATE = 0.12, GAIN = 2, MMAX = 0.045;
  const RAMPS = [0.22, 0.5, 0.78];
  let DT = 0.3 * DX / (1.2 + C0);
  const Ve = r => 1 / (1 + Math.exp((r - RC) / RW)) - 1 / (1 + Math.exp((1 - RC) / RW));
  const rhoFree = q => { let lo = 0, hi = 0.19; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (m * Ve(m) < q) lo = m; else hi = m; } return lo; };
  let R_IN = rhoFree(QIN);
  // particles (drawn cars): K cars per unit of density x length; gaps in road units / ramp pixels
  let K = 475, LPX = 1480, RAMP = [], GAP = 0.0095, GAP_PX = 14, CAR_V = 0.4;
  const F1 = new Float64Array(N + 1), F2 = new Float64Array(N + 1);

  function road(metered) {
    const r = new Float64Array(N).fill(R_IN), q = new Float64Array(N).fill(R_IN * Ve(R_IN));
    return {
      metered, r, q, t: 0, seed: 20261215, out: 0, cumIn: 0, backlog: 0, samples: [[0, 0]],
      queue: [0, 0, 0], meter: [0.008, 0.008, 0.008], merged: [0, 0, 0], arrived: [0, 0, 0],
      cars: [], spawned: 0, ramp: [[], [], []], rspawn: [0, 0, 0], released: [0, 0, 0], green: [-1, -1, -1],
    };
  }
  const rnd = s => { s.seed = (Math.imul(s.seed, 1664525) + 1013904223) >>> 0; return s.seed / 4294967296; };

  function pde(s, dt) {
    const { r, q } = s;
    const rOut = Math.min(r[N - 1], 0.15), qOut = rOut * Ve(rOut);
    // upstream boundary: free arrivals, unless traffic that could not enter is already queued beyond the left edge,
    // in which case the boundary is transmissive so a jam that reaches the edge stays instead of washing out
    const back = s.backlog > 1e-4, R0 = back ? r[0] : R_IN, Q0 = back ? q[0] : QIN;
    for (let i = 0; i <= N; i++) {
      const RL = i === 0 ? R0 : r[i - 1], QL = i === 0 ? Q0 : q[i - 1];
      const RR = i === N ? rOut : r[i], QR = i === N ? qOut : q[i];
      const vL = QL / RL, vR = QR / RR, a = Math.max(Math.abs(vL), Math.abs(vR)) + C0;
      F1[i] = 0.5 * (QL + QR) - 0.5 * a * (RR - RL);
      F2[i] = 0.5 * (QL * vL + C2 * RL + QR * vR + C2 * RR) - 0.5 * a * (QR - QL) - NU * (QR - QL) / DX;
    }
    s.cumIn += F1[0] * dt;
    s.backlog = Math.max(0, s.backlog + (QIN - F1[0]) * dt);
    s.out += F1[N] * dt;
    for (let i = 0; i < N; i++) { r[i] -= dt / DX * (F1[i + 1] - F1[i]); q[i] -= dt / DX * (F2[i + 1] - F2[i]); }
    for (let k = 0; k < 3; k++) {
      // cross-street signals release ramp traffic in platoons (identical draws on both roads)
      const ph = ((s.t + k * 0.37 * CYC) % CYC) / CYC;
      if (ph < DUTY) { const a = DEM / DUTY * dt * (0.8 + 0.4 * rnd(s)); s.queue[k] += a; s.arrived[k] += a; }
      const i0 = Math.floor(RAMPS[k] * N);
      let rate;
      if (s.metered) {
        // ALINEA-style integral controller on the density just downstream of the merge
        const rd = (r[i0 + W + 2] + r[i0 + W + 3] + r[i0 + W + 4]) / 3;
        s.meter[k] = Math.min(MMAX, Math.max(0, s.meter[k] + dt * GAIN * (TARGET - rd)));
        rate = s.meter[k];
      } else rate = FREE_RATE;
      rate = Math.min(rate, s.queue[k] / dt);
      let tot = 0;
      for (let j = 0; j < W; j++) {
        const i = i0 + j, add = Math.min(rate / (W * DX) * dt, Math.max(0, 0.9 - r[i]) * 0.2);
        r[i] += add; q[i] += add * V_RAMP; tot += add * DX;
      }
      s.queue[k] -= tot; s.merged[k] += tot;
    }
    for (let i = 0; i < N; i++) {
      if (r[i] < 1e-3) { r[i] = 1e-3; q[i] = r[i]; }
      const v = q[i] / r[i];
      q[i] += dt * r[i] * (Ve(r[i]) - v) / TAU;
      if (q[i] < 0) q[i] = 0;
    }
    s.t += dt;
  }

  const vAt = (s, x) => {
    const f = Math.max(0, Math.min(N - 1.001, x * N - 0.5)), i = Math.floor(f), u = f - i;
    const v0 = s.q[i] / s.r[i], v1 = s.q[i + 1] / s.r[i + 1];
    return Math.max(0, Math.min(1, v0 + (v1 - v0) * u));
  };

  function particles(s, h) {
    // mainline lanes 0..2, lane 3 = the acceleration lanes (disjoint in x, so one ordered list serves all three)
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
        const k = c.ramp, x0 = RAMPS[k], end = x0 + W * DX + 40 / LPX;
        if ((c.x >= x0 && gapOk(2, c.x, GAP * 0.9)) || c.x >= end) c.lane = 2;
      } else if (rnd(s) < h * 0.5) {
        const to = c.lane + (rnd(s) < 0.5 ? -1 : 1);
        if (to >= 0 && to <= 2 && gapOk(to, c.x, GAP * 1.4)) c.lane = to;
      }
      const d = c.lane - c.ly;
      c.ly += Math.sign(d) * Math.min(Math.abs(d), h * 5);
    }
    s.cars = s.cars.filter(c => c.x < 1.01);
    for (let k = 0; k < 3; k++) {
      const list = s.ramp[k], R = RAMP[k], hold = s.metered ? R.stop : R.len;
      while (K * s.arrived[k] > s.rspawn[k] + 1 && (!list.length || list[list.length - 1].s >= GAP_PX)) {
        list.push({ s: 0, v: CAR_V, rel: false });
        s.rspawn[k]++;
      }
      while (K * s.merged[k] > s.released[k] + 1) {
        const c = list.find(c => !c.rel);
        if (!c) break;
        c.rel = true; s.released[k]++; s.green[k] = s.t;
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

  function advance(s, dtTotal) {
    let left = dtTotal;
    while (left > 1e-9) {
      const h = Math.min(0.01, left);
      let pl = h;
      while (pl > 1e-12) { const dt = Math.min(DT, pl); pde(s, dt); pl -= dt; }
      particles(s, h);
      left -= h;
      const last = s.samples[s.samples.length - 1];
      if (s.t - last[0] >= 0.25) { s.samples.push([s.t, s.out]); if (s.samples.length > 25) s.samples.shift(); }
    }
  }

  function snapshot(s) {
    const a = s.samples[0], b = [s.t, s.out];
    const thr = b[0] - a[0] > 0.2 ? (b[1] - a[1]) / (b[0] - a[0]) : 0;
    let sq = 0, sr = 0;
    for (let i = 0; i < N; i++) { sq += s.q[i]; sr += s.r[i]; }
    const cars = new Float32Array(s.cars.length * 3);
    s.cars.forEach((c, i) => { cars[i * 3] = c.x; cars[i * 3 + 1] = c.ly; cars[i * 3 + 2] = c.v; });
    const rc = [];
    s.ramp.forEach((list, k) => list.forEach(c => rc.push(k, c.s, c.v, c.rel ? 0 : 1)));
    const ramps = new Float32Array(rc);
    const waiting = s.ramp.map((list, k) => Math.max(0, Math.round(K * s.arrived[k] - s.released[k])));
    const hidden = s.ramp.map((list, k) => Math.max(0, Math.floor(K * s.arrived[k] - s.rspawn[k])));
    const green = s.green.map(g => s.metered && s.t - g < 0.06);
    return { thr, speed: sr > 0 ? sq / sr : 0, cars, ramps, waiting, hidden, green, meter: s.meter.slice() };
  }

  let roads = null;
  const post = () => {
    const a = snapshot(roads[0]), b = snapshot(roads[1]);
    self.postMessage({ t: roads[0].t, roads: [a, b] }, [a.cars.buffer, a.ramps.buffer, b.cars.buffer, b.ramps.buffer]);
  };
  self.onmessage = e => {
    const m = e.data;
    if (m.type === "init") {
      K = m.K; LPX = m.LPX; RAMP = m.ramps; GAP = m.gap; GAP_PX = m.gapPx;
      if (m.tune) {
        // headless tuning hook: override model constants
        ({ TAU = TAU, V_RAMP = V_RAMP, QIN = QIN, DEM = DEM, CYC = CYC, DUTY = DUTY, TARGET = TARGET, FREE_RATE = FREE_RATE, C0 = C0, NU = NU, RC = RC, RW = RW, GAIN = GAIN, MMAX = MMAX } = m.tune);
        C2 = C0 * C0; DT = 0.3 * DX / (1.2 + C0);
        R_IN = rhoFree(QIN);
      }
      roads = [road(false), road(true)];
      post();
    } else if (m.type === "advance" && roads) {
      roads.forEach(s => advance(s, m.dt));
      post();
    } else if (m.type === "seek" && roads) {
      roads.forEach(s => advance(s, Math.max(0, m.t - s.t)));
      post();
    }
  };
}
simWorker(self);
