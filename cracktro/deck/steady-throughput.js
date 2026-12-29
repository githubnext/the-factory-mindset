// Meter the ramps and more cars leave the same road: two simulated highways with the same road and the same demand. A second-order macroscopic
// traffic model (Saint-Venant/Payne–Whitham form with Kerner–Konhäuser closure) runs in Cracktro's built-in PDE engine.
// A slide worker advances the drawn cars from its snapshots; WebGL renders them. Interchanges are diamond on-ramps laid
// out with highway geometry: clothoid (Euler spiral) transitions into circular arcs, a tangent, an acceleration lane and a taper.
(() => {
  const WORKER_URL = new URL("./workers/steady-throughput.js", import.meta.url).href;
  // ---------- slide ----------
  window.CracktroDeck.slide({
    id: "steady-throughput",
    scope: true,
    build: ({ h, stepper, how, eyebrow, frame }) => {
      const P = "s-sth";
      const LAST = 1;
      // stage geometry (1920 x 1080 px). The canvas covers the road area; every coordinate below is in stage px.
      const CV = { x: 380, y: 262, w: 1520, h: 700 };
      const X0 = 400, LPX = 1480, LANE = 22;
      const YC = [404, 764];
      const RAMPS = [0.22, 0.5, 0.78], W_CELLS = 8, N = 300;
      // cars are drawn CAR_L long, inside the model's GAP_PX bumper spacing, so a jam still shows separate cars
      const CAR_L = 12, CAR_W = 11;
      const K = 475, GAP = 14 / LPX, GAP_PX = 14;
      // HOLD_T per animation loop: with the default 8 loops the live model holds at time 40. Both exits converge by
      // time ~15, so stills, reduced motion and the takeaway fast-forward to STEADY_T (cheap enough to settle quickly).
      const MS_PER_UNIT = 2000, HOLD_T = 5, STEADY_T = 24, SETTLED_T = 15, EARLY_T = 12;
      // veh/h at the exit: capacity of the equilibrium curve (q_max = 0.1394) is shown as 2,000 veh/h/lane x 3 lanes
      const VEH_H = 6000 / 0.1394;
      const CSS = `
        .${P}-h { position: absolute; left: var(--u-mx); top: 104px; }
        .${P}-lede { position: absolute; left: var(--u-mx); top: 206px; margin: 0; max-width: 1700px; font-size: 30px; color: var(--u-ink-2); }
        .${P}-cv { position: absolute; left: ${CV.x}px; top: ${CV.y}px; width: ${CV.w}px; height: ${CV.h}px; pointer-events: none; }
        .${P}-side { position: absolute; left: var(--u-mx); width: 300px; transition: opacity .5s; }
        .${P}-side .u-pill { font-size: 19px; background: var(--surface); }
        .${P}-big { display: inline-block; margin-top: 14px; font: 400 92px/1 var(--display); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
        .${P}-unit { font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-3); margin-left: 8px; }
        .${P}-cap { margin: 12px 0 0; font: 400 19px/1.35 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--u-ink-3); }
        .${P}-bar { position: relative; margin-top: 10px; width: 284px; height: 14px; border: 2px solid var(--u-ink); border-radius: 7px; overflow: hidden; visibility: hidden; opacity: 0; transition: opacity .5s; }
        .${P}-on .${P}-bar { visibility: visible; opacity: 1; }
        .${P}-bar > i { position: absolute; left: 0; top: 0; bottom: 0; width: 100%; background: var(--u-c); transform: scaleX(0); transform-origin: left; transition: transform .9s ease-out; }
        .${P}-on .${P}-bar > i { transform: scaleX(var(--rate, 0)); }
        .${P}-a .${P}-big { color: var(--u-pink-ink); } .${P}-b .${P}-big { color: var(--u-green-ink); }
        .${P}-tag { position: absolute; font: 400 20px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-3); white-space: nowrap; }
        .${P}-tag.r { transform: translateX(-100%); }
        .${P}-ovf { position: absolute; font: 400 18px/1 var(--mono); letter-spacing: .06em; color: var(--u-blue-ink); white-space: nowrap; transform: translateX(-50%); }
        .${P}-ovf.a { color: var(--u-pink-ink); }
        .${P}-legend { position: absolute; left: ${X0}px; top: 1000px; display: flex; gap: 28px; align-items: center;
          font: 400 19px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-2); transition: opacity .4s; }
        .${P}-on .${P}-legend { opacity: 0; }
        .${P}-legend i { display: inline-block; width: 18px; height: 10px; border-radius: 3px; margin-right: 10px; vertical-align: 1px; background: var(--u-c); }
        .${P}-lede { transition: opacity .4s; }
        .${P}-on .${P}-lede { opacity: 0; }
        .${P}-take { position: absolute; left: var(--u-mx); top: 197px; margin: 0; font: 400 42px/1.1 var(--display);
          letter-spacing: -0.02em; opacity: 0; transform: translateY(12px); transition: opacity .5s, transform .5s; }
        .${P}-take small { display: block; margin-top: 2px; font: 400 18px/1 var(--mono); letter-spacing: .1em; text-transform: uppercase; color: var(--u-ink-3); }
        .${P}-stamp { position: absolute; right: var(--u-mx); top: 212px; font: 400 18px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase;
          color: var(--u-ink-3); border: 1.5px dashed var(--u-ink-3); border-radius: 4px; padding: 6px 10px; }
        .${P}-take .u-em { color: var(--u-green-ink); }
        .${P}-on .${P}-take { opacity: 1; transform: none; }
        .${P}-ev { position: absolute; right: var(--u-mx); top: 112px; z-index: 5; }
        .${P}-nogl { position: absolute; left: ${CV.x}px; top: 560px; font-size: 30px; color: var(--u-ink-3); }
        .${P}-rate { position: relative; display: inline-block; }
        .${P}-rate .${P}-big { transition: opacity .5s; }
        .${P}-rate .${P}-q { position: absolute; left: 0; top: 0; opacity: 1; color: var(--u-ink-3); transition: opacity .5s; }
        .${P}-rate .${P}-num { opacity: 0; }
        .${P}-on .${P}-rate .${P}-q { opacity: 0; } .${P}-on .${P}-rate .${P}-num { opacity: 1; }
        .${P}-exit { position: absolute; transform: translateX(-100%); text-align: right; background: var(--surface);
          border: 2px solid var(--u-ink); border-radius: 8px; padding: 8px 14px 10px;
          visibility: hidden; opacity: 0; transition: opacity .5s; } /* a tally before the takeaway would answer the question marks */
        .${P}-on .${P}-exit { visibility: visible; opacity: 1; }
        .${P}-exit b { display: block; font: 400 64px/1.2 var(--display); letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
        .${P}-exit.a b { color: var(--u-pink-ink); } .${P}-exit.b b { color: var(--u-green-ink); }
        .${P}-exit span { display: block; white-space: nowrap; margin-top: 2px; font: 400 17px/1.2 var(--mono); letter-spacing: .06em; text-transform: uppercase; color: var(--u-ink-3); }
        .${P}-map { position: absolute; font: 400 18px/1.2 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--u-ink);
          background: var(--surface); border-left: 3px solid var(--u-blue-ink); padding: 4px 8px; white-space: nowrap; }
        .${P}-map b { font-weight: 400; color: var(--u-blue-ink); }
        .${P}-why { position: absolute; font: 400 30px/1 var(--sans); color: var(--u-green-ink);
          white-space: nowrap; opacity: 0; transition: opacity .5s; }
        .${P}-on .${P}-why { opacity: 1; }
        @media (prefers-reduced-motion: reduce) { .${P} * { transition: none !important; } }
        .motion-off .${P} *, .still .${P} *, .still.${P} * { transition: none !important; }
      `;
      if (!document.getElementById(`${P}-css`)) document.head.append(h("style", { id: `${P}-css` }, CSS));

      // ---------- interchange geometry ----------
      // A diamond interchange's eastbound on-ramp leaves the cross street heading north, turns east through a tight
      // spiral–arc–spiral (curb return), runs a short tangent at the approach angle, then eases parallel to the freeway
      // through a long, flat spiral–arc–spiral before a parallel acceleration lane and a taper. Curvature varies linearly
      // along each clothoid, so heading changes smoothly, as on a real ramp.
      const integrate = (st, segs) => {
        const pts = [[st.x, st.y]];
        let { x, y, th } = st;
        for (const g of segs) {
          const n = Math.max(1, Math.ceil(g.len / 2)), ds = g.len / n;
          for (let i = 0; i < n; i++) {
            const k = g.k0 + (g.k1 - g.k0) * (i + 0.5) / n, tm = th + k * ds / 2;
            x += Math.cos(tm) * ds; y += Math.sin(tm) * ds; th += k * ds;
            pts.push([x, y]);
          }
        }
        return { pts, x, y, th };
      };
      // spiral in, circular arc, spiral out: turns `turn` radians at radius R with spirals of length Ls (turn > Ls / R)
      const curve = (turn, R, Ls) => [
        { len: Ls, k0: 0, k1: 1 / R },
        { len: Math.max(0, (turn - Ls / R) * R), k0: 1 / R, k1: 1 / R },
        { len: Ls, k0: 1 / R, k1: 0 },
      ];
      const ALPHA = 30 * Math.PI / 180, R1 = 30, LS1 = 20, R2 = 160, LS2 = 40;
      const TURN1 = curve(Math.PI / 2 - ALPHA, R1, LS1), TURN2 = curve(ALPHA, R2, LS2);
      const ACC = 50 + W_CELLS / N * LPX, TAPER = 60;
      const rampGeom = (k, yc) => {
        const xs = X0 + RAMPS[k] * LPX, gx = xs - 50, crossX = gx - 200, sx = crossX + 3 * LANE / 2, ey = yc + 2 * LANE;
        const probe1 = integrate({ x: 0, y: 0, th: -Math.PI / 2 }, TURN1);
        const probe2 = integrate({ x: 0, y: 0, th: -ALPHA }, TURN2);
        const T = (gx - sx - probe1.x - probe2.x) / Math.cos(ALPHA);
        const rise = -(probe1.y + probe2.y - T * Math.sin(ALPHA));
        const curveY = ey + rise, bottom = yc + 186;
        const path = integrate({ x: sx, y: bottom, th: -Math.PI / 2 },
          [{ len: bottom - curveY, k0: 0, k1: 0 }, ...TURN1, { len: T, k0: 0, k1: 0 }, ...TURN2]);
        const cum = [0];
        for (let i = 1; i < path.pts.length; i++) cum.push(cum[i - 1] + Math.hypot(path.pts[i][0] - path.pts[i - 1][0], path.pts[i][1] - path.pts[i - 1][1]));
        const len = cum[cum.length - 1];
        const ap = Math.ceil((bottom - curveY) / 2);
        return { k, xs, gx, crossX, pts: path.pts, ramp: path.pts.slice(ap), cum, len, stop: len - 150, bottom, approach: bottom - curveY };
      };
      const GEOM = YC.map(yc => RAMPS.map((_, k) => rampGeom(k, yc)));
      const at = (g, s) => {
        s = Math.max(0, Math.min(g.len - 1e-6, s));
        let lo = 0, hi = g.cum.length - 1;
        while (hi - lo > 1) { const m = (lo + hi) >> 1; if (g.cum[m] <= s) lo = m; else hi = m; }
        const a = g.pts[lo], b = g.pts[hi], u = (s - g.cum[lo]) / (g.cum[hi] - g.cum[lo] || 1);
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])];
      };

      // ---------- WebGL ----------
      const canvas = h("canvas", { class: `${P}-cv`, "aria-hidden": "true" });
      const DPR = 2;
      canvas.width = CV.w * DPR; canvas.height = CV.h * DPR;
      const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true })
        || canvas.getContext("webgl", { antialias: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
      const hex = (c, a = 1) => [parseInt(c.slice(1, 3), 16) / 255, parseInt(c.slice(3, 5), 16) / 255, parseInt(c.slice(5, 7), 16) / 255, a];
      const COL = {
        asphalt: hex("#d3dad6"), edge: hex("#424a53"), dash: hex("#ffffff"), deck: hex("#e9edec"), rail: hex("#000000"),
        gore: hex("#ffffff"), green: hex("#08872b"), orange: hex("#e96e12"), pink: hex("#f73678"), blue: hex("#168ffb"),
        mustard: hex("#bba00a"), signal: hex("#1f2328"),
      };
      const mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
      const speedCol = v => v > 0.45 ? COL.green : v > 0.2 ? mix(COL.orange, COL.green, (v - 0.2) / 0.25) : mix(COL.pink, COL.orange, Math.max(0, v - 0.04) / 0.16);
      // triangle batches: 6 floats per vertex (x, y, r, g, b, a)
      const batch = () => {
        const a = [];
        const tri = (p, q, r, c) => a.push(p[0], p[1], ...c, q[0], q[1], ...c, r[0], r[1], ...c);
        const quad = (p, q, r, s, c) => { tri(p, q, r, c); tri(p, r, s, c); };
        const rect = (x, y, w, hh, c) => quad([x, y], [x + w, y], [x + w, y + hh], [x, y + hh], c);
        const box = (cx, cy, th, l, w, c) => {
          const ux = Math.cos(th), uy = Math.sin(th), hl = l / 2, hw = w / 2;
          const P0 = [cx - ux * hl + uy * hw, cy - uy * hl - ux * hw], P1 = [cx + ux * hl + uy * hw, cy + uy * hl - ux * hw];
          const P2 = [cx + ux * hl - uy * hw, cy + uy * hl + ux * hw], P3 = [cx - ux * hl - uy * hw, cy - uy * hl + ux * hw];
          quad(P0, P1, P2, P3, c);
        };
        // ribbon between offsets o0 and o1 (left-hand normal) along a polyline; o0/o1 may be functions of the index
        const ribbon = (pts, o0, o1, c) => {
          const n = pts.length, L = [], R = [];
          for (let i = 0; i < n; i++) {
            const a0 = pts[Math.max(0, i - 1)], a1 = pts[Math.min(n - 1, i + 1)];
            const dx = a1[0] - a0[0], dy = a1[1] - a0[1], d = Math.hypot(dx, dy) || 1, nx = dy / d, ny = -dx / d;
            const u = typeof o0 === "function" ? o0(i) : o0, v = typeof o1 === "function" ? o1(i) : o1;
            L.push([pts[i][0] + nx * u, pts[i][1] + ny * u]); R.push([pts[i][0] + nx * v, pts[i][1] + ny * v]);
          }
          for (let i = 0; i < n - 1; i++) quad(L[i], L[i + 1], R[i + 1], R[i], c);
        };
        return { a, tri, quad, rect, box, ribbon };
      };
      let prog = null, sbuf = null, dbuf = null, sCount = 0, glOk = !!gl;
      const VS = `attribute vec2 p; attribute vec4 c; uniform vec4 v; varying vec4 vc;
        void main() { vec2 u = (p - v.xy) / v.zw; gl_Position = vec4(u.x * 2.0 - 1.0, 1.0 - u.y * 2.0, 0.0, 1.0); vc = c; }`;
      const FS = `precision mediump float; varying vec4 vc; void main() { gl_FragColor = vc; }`;
      const setupGl = () => {
        const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
        prog = gl.createProgram();
        gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
        // static layers: everything under the cars, then the bridge decks that pass over them
        const under = batch(), over = batch();
        const RD = 3 * LANE / 2, ROAD_END = X0 + LPX + 20;
        YC.forEach((yc, r) => {
          const mainPts = [[X0 - 20, yc], [ROAD_END, yc]];
          under.ribbon(mainPts, -RD - 3, RD + 3, COL.edge);
          GEOM[r].forEach(g => {
            // cross street (two lanes each way) as an overpass; the bridge deck is drawn again above the cars
            const cx = g.crossX, top = yc - 120;
            under.rect(cx - 2 * LANE - 3, top, 4 * LANE + 6, g.bottom - top, COL.edge);
            under.rect(cx - 2 * LANE, top, 4 * LANE, g.bottom - top, COL.asphalt);
            // ramp: outlined ribbon along the clothoid path, then the acceleration lane and taper
            under.ribbon(g.ramp, -LANE / 2 - 3, LANE / 2 + 3, COL.edge);
            const accPts = [[g.gx - 2, yc + 2 * LANE], [g.gx + ACC, yc + 2 * LANE]];
            under.ribbon(accPts, -LANE / 2 - 4, LANE / 2 + 3, COL.edge);
            const tp = Array.from({ length: 21 }, (_, i) => [g.gx + ACC + TAPER * i / 20, yc + 2 * LANE]);
            under.ribbon(tp, -LANE / 2 - 4, i => LANE / 2 + 3 - (LANE + 3) * i / 20, COL.edge);
          });
          under.ribbon(mainPts, -RD, RD, COL.asphalt);
          GEOM[r].forEach(g => {
            under.ribbon(g.ramp, -LANE / 2, LANE / 2, COL.asphalt);
            under.rect(g.gx - 2, yc + RD - 1, ACC + 2, LANE + 1, COL.asphalt);
            const tp = Array.from({ length: 21 }, (_, i) => [g.gx + ACC + TAPER * i / 20, yc + 2 * LANE]);
            under.ribbon(tp, -LANE / 2 - 1, i => LANE / 2 - LANE * i / 20, COL.asphalt);
            // gore: white edge line where the ramp meets the freeway, dashed line along the acceleration lane
            for (let x = g.gx + 6; x < g.gx + ACC + TAPER - 10; x += 14) under.rect(x, yc + RD - 1, 7, 2, COL.dash);
            under.rect(g.crossX, yc - 120, 1.5, g.bottom - yc + 120, COL.mustard);
            // ramp meter: stop bar and signal head beside the ramp (only on the metered road)
            if (r === 1) {
              const [mx, my, th] = at(g, g.stop + 6);
              under.box(mx, my, th + Math.PI / 2, LANE, 2.5, COL.dash);
            }
          });
          // lane lines
          for (let l = 1; l < 3; l++) for (let x = X0 - 20; x < ROAD_END; x += 26) under.rect(x, yc - RD + l * LANE - 1, 13, 2, COL.dash);
          GEOM[r].forEach(g => {
            const cx = g.crossX, bw = 4 * LANE + 14;
            over.rect(cx - bw / 2, yc - RD - 12, bw, 2 * RD + 24, COL.deck);
            over.rect(cx - 2 * LANE, yc - RD - 12, 4 * LANE, 2 * RD + 24, COL.asphalt);
            over.rect(cx - bw / 2, yc - RD - 12, 3, 2 * RD + 24, COL.rail);
            over.rect(cx + bw / 2 - 3, yc - RD - 12, 3, 2 * RD + 24, COL.rail);
            over.rect(cx - 0.75, yc - RD - 12, 1.5, 2 * RD + 24, COL.mustard);
          });
        });
        const all = new Float32Array([...under.a, ...over.a]);
        sbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sbuf); gl.bufferData(gl.ARRAY_BUFFER, all, gl.STATIC_DRAW);
        sCount = { under: under.a.length / 6, over: over.a.length / 6 };
        dbuf = gl.createBuffer();
      };
      if (glOk) { try { setupGl(); } catch (e) { glOk = false; console.warn("steady-throughput: WebGL setup failed", e); } }

      const drawBuf = (buf, first, count) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        const pl = gl.getAttribLocation(prog, "p"), cl = gl.getAttribLocation(prog, "c");
        gl.enableVertexAttribArray(pl); gl.vertexAttribPointer(pl, 2, gl.FLOAT, false, 24, 0);
        gl.enableVertexAttribArray(cl); gl.vertexAttribPointer(cl, 4, gl.FLOAT, false, 24, 8);
        gl.drawArrays(gl.TRIANGLES, first, count);
      };
      const draw = frame => {
        if (!glOk) return;
        const dyn = batch();
        frame.roads.forEach((rd, r) => {
          const yc = YC[r];
          const c = rd.cars;
          for (let i = 0; i < c.length; i += 3) {
            const x = X0 + c[i] * LPX, ly = c[i + 1], y = yc - LANE + ly * LANE;
            dyn.box(x, y, 0, CAR_L, CAR_W, speedCol(c[i + 2]));
          }
          const rc = rd.ramps;
          for (let i = 0; i < rc.length; i += 4) {
            const g = GEOM[r][rc[i]], [x, y, th] = at(g, rc[i + 1]);
            const waiting = rc[i + 3] > 0 && rc[i + 2] < 0.05;
            dyn.box(x, y, th, CAR_L, CAR_W, waiting ? (r === 1 ? COL.blue : COL.pink) : speedCol(rc[i + 2]));
          }
          if (r === 1) GEOM[r].forEach((g, k) => {
            const [mx, my, th] = at(g, g.stop + 6), nx = Math.sin(th), ny = -Math.cos(th);
            const px = mx - nx * (LANE / 2 + 12), py = my - ny * (LANE / 2 + 12);
            dyn.box(px, py, th, 10, 18, COL.signal);
            dyn.box(px - Math.cos(th) * 0, py, th, 6, 6, rd.green[k] ? COL.green : COL.pink);
          });
        });
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.uniform4f(gl.getUniformLocation(prog, "v"), CV.x, CV.y, CV.w, CV.h);
        gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        drawBuf(sbuf, 0, sCount.under);
        gl.bindBuffer(gl.ARRAY_BUFFER, dbuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dyn.a), gl.DYNAMIC_DRAW);
        drawBuf(dbuf, 0, dyn.a.length / 6);
        drawBuf(sbuf, sCount.under, sCount.over);
      };

      // ---------- HTML overlay ----------
      const side = (cls, y, pillCls, pill, note) => {
        const big = h("span", { class: `${P}-big ${P}-num` }, "—");
        const fill = h("i", {});
        const el = h("div", { class: `${P}-side ${cls}`, style: `top:${y}px` },
          h("span", { class: `u-pill ${pillCls}` }, pill),
          h("p", { class: `${P}-cap` }, note),
          h("div", {}, h("span", { class: `${P}-rate` }, big, h("span", { class: `${P}-big ${P}-q`, "aria-hidden": "true" }, "?")),
            h("span", { class: `${P}-unit` }, "veh/h")),
          h("div", { class: `${P}-bar ${pillCls}` }, fill));
        el.dataset.crChart = ""; big.dataset.crChartMark = ""; fill.dataset.crChartMark = "";
        return { el, big, fill };
      };
      const A = side(`${P}-a`, YC[0] - 126, "u-pink", "Unmetered on-ramps", "Steady-state exit rate");
      const B = side(`${P}-b`, YC[1] - 126, "u-green", "Metered on-ramps", "Steady-state exit rate");
      const tags = [];
      YC.forEach((yc, r) => {
        tags.push(h("span", { class: `${P}-tag r`, style: `left:${X0 + LPX}px;top:${yc - 3 * LANE / 2 - 32}px` }, "Exit →"));
      });
      // on-road exit counters: cumulative cars that have left each road (drawn-car units, from the model's outflow)
      const exits = YC.map((yc, r) => {
        const n = h("b", {}, "0");
        tags.push(h("div", { class: `${P}-exit ${r === 0 ? "a" : "b"}`, style: `left:${X0 + LPX}px;top:${yc + 66}px` },
          n, h("span", {}, "cars out since start")));
        return n;
      });
      // what the road stands for in the factory
      const g0 = GEOM[0][0], g1 = GEOM[1][0];
      tags.push(
        h("span", { class: `${P}-map`, style: `left:${g0.crossX + 3 * LANE / 2 + 22}px;top:${g0.bottom - 54}px` }, h("b", {}, "Ramp"), " = agent work queue"),
        h("span", { class: `${P}-map`, style: `left:${g0.gx - 30}px;top:${YC[0] + 2 * LANE + 26}px` }, h("b", {}, "Merge"), " = review"),
        h("span", { class: `${P}-map`, style: `left:${g1.crossX + 3 * LANE / 2 + 22}px;top:${g1.bottom - 54}px` }, h("b", {}, "Meter"), " = paced release"),
        h("span", { class: `${P}-why`, style: `left:${X0}px;top:986px` }, "A short wait at the ramp, no jam on the road."));
      const ovf = GEOM.map((row, r) => row.map(g => {
        const el = h("span", { class: `${P}-ovf ${r === 0 ? "a" : ""}`, style: `left:${g.crossX + 3 * LANE / 2}px;top:${g.bottom + 6}px` }, "");
        tags.push(el);
        return el;
      }));
      const legend = h("div", { class: `${P}-legend` },
        ...[["u-green", "Flowing"], ["u-orange", "Slowing"], ["u-pink", "Stopped"], ["u-blue", "Waiting at the meter"]].map(([c, t]) => h("span", { class: c }, h("i", {}), t)));
      const takeNum = h("span", { class: "u-em" }, "");
      const takeAt = h("small", {}, "");
      const take = h("p", { class: `${P}-take` }, "Same road, same demand: ", takeNum, takeAt);
      const stamp = h("span", { class: `${P}-stamp` }, "Simulated · illustrative, not calibrated");
      const nogl = glOk ? null : h("p", { class: `${P}-nogl` }, "This simulation needs WebGL.");

      const evBtn = window.CracktroDeck.explain({
        title: "The traffic model behind both highways",
        steps: [
          { text: "Traffic as a fluid. Density `rho` (cars per length) and flow `q = rho v` obey the shallow-water (Saint-Venant) form used for macroscopic traffic: a continuity equation with an on-ramp source `S`, and a momentum equation with a pressure term.",
            math: ["rho_t + q_x = S", "q_t + (q v + c_0^2 rho)_x = nu q_(xx) + rho (V_e(rho) - v) / tau + S v_r"] },
          { text: "Drivers relax toward an equilibrium speed `V_e` over time `tau`. With the Kerner–Konhäuser curve, flow peaks at capacity and dense traffic is unstable: small disturbances, like a platoon of merging cars, grow into stop-and-go waves that discharge below capacity.",
            math: "V_e(rho) = 1 / (1 + e^((rho - 0.25) / 0.06)) - 3.72 * 10^(-6)" },
          { text: "Ramp metering: an ALINEA-style integral controller sets each ramp's release rate `r` from the density measured just downstream of the merge, holding it below the critical density so the freeway keeps flowing at near capacity.",
            math: 'r(t + Delta t) = r(t) + K_R Delta t (rho_"target" - rho_"down")' },
          { text: "Cracktro's built-in 1D PDE engine solves a finite-volume Rusanov scheme on 300 cells in a worker; both roads get identical platoons from the cross-street signals. Illustrative, not calibrated to a real freeway." },
        ],
      });
      const evSlot = h("div", { class: `${P}-ev` }, evBtn);

      const root = frame(`u-process ${P}`, eyebrow("The Steady Factory · Flow"),
        h("h2", { class: `u-h u-h-s ${P}-h` }, "Meter the ramps and ", h("span", { class: "u-em" }, "more cars"), " leave the same road."),
        h("p", { class: `${P}-lede` }, "Same road, same demand. Top: every ramp floods in at once. Bottom: one car at a time."),
        canvas, A.el, B.el, ...tags, legend, take, stamp, evSlot, ...(nogl ? [nogl] : []));
      const slideEl = root.firstChild;

      const show = f => {
        const ra = f.roads[0], rb = f.roads[1];
        [[A, ra], [B, rb]].forEach(([S, rd]) => {
          const vh = rd.thr * VEH_H;
          // the rolling window is empty for a moment after a seek; keep the last reading instead of blinking to zero
          if (rd.thr > 0 && Number.isFinite(vh)) {
            S.big.textContent = window.CracktroMeasurements.format({ value: Math.round(vh / 10) * 10, digits: 0 });
            S.fill.style.setProperty("--rate", Math.min(1, vh / 6000).toFixed(3)); // full bar: the 6,000 veh/h capacity
          }
        });
        exits.forEach((n, r) => { if (outs[r] != null) n.textContent = window.CracktroMeasurements.format({ value: Math.round(K * outs[r]), digits: 0 }); });
        // skip the queue tags on intermediate fast-forward frames so they do not blink on and off
        if (!finalFrame || Math.abs(f.t - finalFrame.target) < 1e-6) f.roads.forEach((rd, r) => rd.hidden.forEach((n, k) => { ovf[r][k].textContent = n > 0 ? `+${n} queued` : ""; }));
        if (ra.thr && rb.thr) {
          const d = Math.round(100 * (rb.thr / ra.thr - 1));
          takeNum.textContent = `${d >= 0 ? "+" : ""}${d}% higher exit rate.`;
          takeAt.textContent = `Simulated, model time ${Math.round(f.t)}${f.t >= SETTLED_T ? " · steady state" : " · still settling"}`;
        }
        draw(f);
      };

      const SAY = [
        "Illustrative simulation. Two highways, three lanes eastbound, with three diamond interchanges each. Labels map the road to the factory: ramp = agent work queue, merge = review, meter = paced release. Identical demand: the cross-street signals release platoons onto each on-ramp. Top, unmetered: platoons merge at once, the merges break down and the jam spills back over the whole road; pink cars are stopped. Bottom, metered: a signal at each ramp releases one car at a time, blue cars wait at the meter, and the freeway stays green. The exit rates show as question marks: which road lets more cars out?",
        "The simulation fast-forwards to its steady state, the question marks resolve to about 3,500 and 5,400 vehicles an hour, a counter at each exit shows the cars out since the start, a note says the metered road costs a short wait at the ramp but has no jam, and the takeaway replaces the lede: same road, same demand, +54% higher exit rate. The counters include the warm-up, so their gap is smaller. The analogy for a factory: release agent work at the rate review can absorb.",
      ];
      const st = stepper(LAST, {
        el: slideEl,
        onStep: k => {
          slideEl.classList.toggle(`${P}-on`, k >= 1);
          // the takeaway quotes the converged exit numbers, so fast-forward the model to its hold time first
          if (k >= 1) {
            if (latestTime != null && latestTime >= STEADY_T) { frozen = true; owed = 0; }
            else void seekToHold()?.catch(() => {});
          }
        },
        describe: k => SAY[k],
      });
      const reduced = () => window.CracktroDeck.reducedMotion();

      // ---------- built-in PDE model and particle worker ----------
      const traffic = { ramps: RAMPS };
      const sims = {
        free: { ...CracktroSim.pde1d({ cells: N, traffic }), seed: 20261215 },
        metered: { ...CracktroSim.pde1d({ cells: N, traffic: { ...traffic, metered: true } }), seed: 20261215 },
      };
      let worker = null, clock = null, offFrame = () => {}, owed = 0, last = null;
      let stepping = false, frozen = false, latestTime = null, finalFrame = null, outs = [null, null];
      // never hold before the model has converged, so stills and the takeaway always quote the steady state
      const holdT = () => { const n = window.CracktroDeck.animationLoops(); return Number.isFinite(n) ? Math.max(STEADY_T, n * HOLD_T) : Infinity; };
      let failed = false;
      const atHold = () => latestTime != null && Math.abs(latestTime - target) < 1e-6;
      const reportError = error => {
        frozen = true; failed = true;
        if (finalFrame) {
          finalFrame.reject(error);
          finalFrame = null;
        }
        console.error("steady-throughput: simulation failed", error);
      };
      const stop = () => {
        offFrame();
        offFrame = () => {};
        if (finalFrame) {
          finalFrame.reject(new Error("Simulation stopped before its final frame"));
          finalFrame = null;
        }
        if (worker) worker.terminate();
        worker = null;
        clock = null; stepping = false; owed = 0; last = null;
      };
      const startWorker = () => {
        if (worker) worker.terminate();
        worker = new Worker(WORKER_URL);
        worker.onmessage = e => {
          latestTime = e.data.t;
          show(e.data);
          if (finalFrame && Math.abs(latestTime - finalFrame.target) < 1e-6) {
            const ready = finalFrame;
            finalFrame = null;
            ready.resolve();
          }
        };
        worker.onerror = event => reportError(event.error instanceof Error ? event.error : new Error(event.message || "Particle worker failed"));
        worker.postMessage({ type: "init", K, LPX, gap: GAP, gapPx: GAP_PX,
          ramps: GEOM[0].map(g => ({ len: g.len, stop: g.stop, gore: (g.gx - X0) / LPX })) });
      };
      const pump = () => {
        if (!clock || stepping || frozen || owed <= 0) return;
        const activeClock = clock;
        const remaining = holdT() - activeClock.position.time;
        const count = Math.min(6, Math.floor(owed * activeClock.hz), Math.floor(remaining * activeClock.hz));
        if (count <= 0) return;
        owed -= count / activeClock.hz;
        stepping = true;
        activeClock.step(count).then(() => {
          stepping = false;
          if (clock !== activeClock) return;
          if (activeClock.position.time >= holdT()) {
            frozen = true;
            owed = 0;
            void activeClock.pause().catch(reportError);
          } else pump();
        }).catch(error => {
          stepping = false;
          if (clock === activeClock && !frozen) reportError(error);
        });
      };
      // the takeaway step quotes converged rates, so it seeks STEADY_T; a still of the opening frame stops earlier, before the rates are revealed
      let target = STEADY_T;
      const holdFor = () => slideEl.classList.contains(`${P}-on`) ? STEADY_T : EARLY_T;
      const seekToHold = (to = STEADY_T) => {
        if (!clock || !worker) return;
        if (finalFrame && finalFrame.target !== to) return finalFrame.promise.then(() => seekToHold(to));
        target = to;
        if (atHold()) return Promise.resolve();
        if (finalFrame) return finalFrame.promise;
        let resolve, reject;
        const promise = new Promise((ok, no) => { resolve = ok; reject = no; });
        finalFrame = { target, resolve, reject, promise };
        frozen = true;
        owed = 0;
        const targetStep = Math.round(target * clock.hz);
        const activeClock = clock;
        // long hops to get there, then short ones for the last stretch: the worker feeds at most one row of cars per
        // snapshot, so long hops alone would end on a road without cars
        const HOP = 500, FINE = Math.round(activeClock.hz / 13), fineFrom = targetStep - Math.round(1.4 * activeClock.hz);
        const seek = async () => {
          await activeClock.pause();
          while (activeClock.position.step !== targetStep) {
            if (clock !== activeClock) return;
            const current = activeClock.position.step;
            const step = current < targetStep
              ? Math.min(targetStep, current < fineFrom ? Math.min(fineFrom, current + HOP) : current + FINE)
              : Math.max(targetStep, current - HOP);
            await activeClock.seek(step);
          }
        };
        void seek().catch(error => { if (clock === activeClock) reportError(error); });
        return promise;
      };
      const slide = {
        group: "steady",
        notes:
          "What: Two simulated highways, same road and same demand from three on-ramps fed in platoons by cross-street signals. A second-order macroscopic traffic model (Saint-Venant/Payne–Whitham form with a Kerner–Konhäuser equilibrium speed) runs in Cracktro's built-in 1D PDE engine. Unmetered, platoons merge at once and the merges break down into stop-and-go waves that discharge below capacity. Metered (ALINEA-style feedback on downstream density), cars wait briefly at the ramp signal and the freeway holds near capacity, so more cars leave the exit. Interchanges are drawn with clothoid spiral–arc–spiral ramps, a parallel acceleration lane and a taper. Illustrative, not calibrated.\nWhy: Throughput comes from steady intake, not from pushing more work in at once. That is this model. The factory link is an analogy: flooding review with agent pull requests could jam it in a similar way.\nWhen: Opens The Steady Factory band, right after its header; point at the labels (ramp = agent work queue, merge = review), let the top road jam end to end and ask which road lets more cars out, then press: the model fast-forwards to steady state, the question marks and exit counters resolve and the takeaway shows the simulated +54% exit rate (the cumulative counters differ less because they include the warm-up), before the tortoise and the hare.",
        reading: {
          summary: "Illustrative simulation: ramp metering keeps a freeway near capacity; unmetered platoons trigger stop-and-go waves and lower throughput.",
          blocks: [
            { type: "text", text: "Heading: Meter the ramps and more cars leave the same road. Ramp = agent work queue, merge = review, meter = paced release. Two simulated three-lane highways share the same road and demand: three diamond-interchange on-ramps fed in platoons by cross-street signals. Top, unmetered: platoons merge at once, the merges break down and the jam spills back over the whole road. Bottom, metered: ramp signals release one car at a time, holding density just downstream of each merge below critical, so the freeway flows near capacity." },
            { type: "text", text: "Model: Cracktro's built-in declarative 1D PDE engine solves a second-order macroscopic traffic model in Saint-Venant form, rho_t + q_x = S and q_t + (q v + c0^2 rho)_x = nu q_xx + rho (Ve(rho) - v) / tau. At the converged state the takeaway step fast-forwards to, the metered road leaves about half again as many vehicles per hour at the exit (about 5,400 against 3,500). Illustrative, not calibrated to a real freeway." },
            { type: "text", text: "Takeaway: same road, same demand, a higher exit rate when the intake is steady. The analogy for a factory: release agent work at the rate review can absorb." },
          ],
        },
        el: root,
        ...st,
        enter(dir) {
          st.enter(dir);
          frozen = reduced();
          failed = false;
          owed = 0; last = null; latestTime = null; outs = [null, null];
          startWorker();
          if (frozen && clock) void seekToHold(holdFor());
        },
        leave() {
          frozen = true;
          stop();
        },
        still() {
          st.still();
          return seekToHold(holdFor());
        },
        // while the model fast-forwards (takeaway step, reduced motion, stills) the slide is not settled yet
        remaining() { return !failed && (finalFrame || (reduced() && !atHold())) ? 250 : 0; },
        tick(t) {
          if (last != null) owed += Math.min(100, t - last) / MS_PER_UNIT;
          last = t;
          pump();
        },
      };
      return CracktroSim.attach(slide, {
        sims, sync: true, autostart: false,
        onError: reportError,
        ready(_, attachedSlide, groupClock) {
          clock = groupClock;
          offFrame = clock.onFrame((snapshots, position) => {
            outs = [snapshots.free.state, snapshots.metered.state].map(s => s.fields.find(f => f.name === "density")?.outlet ?? null);
            if (worker) worker.postMessage({
              type: "frame", t: position.time,
              roads: [snapshots.free.state, snapshots.metered.state],
            });
          });
          if (frozen) void seekToHold(holdFor())?.catch(() => {});
          else pump();
        },
      });
    },
  });
})();
