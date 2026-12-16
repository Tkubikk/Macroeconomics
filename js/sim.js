/* Model simulations and the SVG line chart used across the site. */
(function () {
  const T = 40, T0 = 8;

  /* Solow model with population growth n and labour-augmenting technology g.
     Exact discrete time: K' = (1-d)K + sY, L' = (1+n)L, E' = (1+g)E, Y = A K^a (E L)^(1-a). */
  function solow(p, shock) {
    const run = (withShock) => {
      let { s, d, a, A, n, g } = p;
      const kss = (A0) => Math.pow((s * A0) / ((1 + n) * (1 + g) - 1 + d), 1 / (1 - a));
      let L = 1, E = 1, K = kss(A) * E * L;
      const out = { y: [], k: [], c: [], i: [], ye: [], ke: [], gy: [] };
      let prevY = null;
      for (let t = 0; t < T; t++) {
        if (withShock && t === T0) {
          if (shock.type === 's') s = shock.to;
          if (shock.type === 'A') A = A * shock.to;
          if (shock.type === 'd') d = shock.to;
          if (shock.type === 'n') n = shock.to;
          if (shock.type === 'g') g = shock.to;
          if (shock.type === 'K') K = K * (1 - shock.to);
          if (shock.type === 'L') { L = L * (1 + shock.to); }
        }
        const Y = A * Math.pow(K, a) * Math.pow(E * L, 1 - a);
        const I = s * Y, C = Y - I;
        out.y.push(Y / L); out.k.push(K / L); out.c.push(C / L); out.i.push(I / L);
        out.ye.push(Y / (E * L)); out.ke.push(K / (E * L));
        out.gy.push(prevY == null ? null : 100 * (Y / L / prevY - 1));
        prevY = Y / L;
        K = (1 - d) * K + I; L = L * (1 + n); E = E * (1 + g);
      }
      return out;
    };
    return pair(run(false), run(true));
  }

  /* Romer-style R&D model: Y = A K^a Ly^(1-a), A' = A(1 + z La), La = l L, L constant. */
  function rnd(p, shock) {
    const run = (withShock) => {
      let { s, d, a, z, l } = p;
      const L = 1;
      const tilde = (l0) => {
        const gA = z * l0 * L, gT = Math.pow(1 + gA, 1 / (1 - a)) - 1;
        return Math.pow(s / (gT + d), 1 / (1 - a));
      };
      let A = 1, Ly = (1 - l) * L;
      let K = tilde(l) * Math.pow(A, 1 / (1 - a)) * Ly;
      const out = { y: [], k: [], c: [], i: [], gy: [], gA: [] };
      let prevY = null;
      for (let t = 0; t < T; t++) {
        if (withShock && t === T0) {
          if (shock.type === 'l') l = shock.to;
          if (shock.type === 's') s = shock.to;
          if (shock.type === 'z') z = shock.to;
        }
        Ly = (1 - l) * L;
        const Y = A * Math.pow(K, a) * Math.pow(Ly, 1 - a);
        const I = s * Y, C = Y - I;
        out.y.push(Y / L); out.k.push(K / L); out.c.push(C / L); out.i.push(I / L);
        out.gy.push(prevY == null ? null : 100 * (Y / L / prevY - 1));
        out.gA.push(100 * z * l * L);
        prevY = Y / L;
        K = (1 - d) * K + I; A = A * (1 + z * l * L);
      }
      return out;
    };
    return pair(run(false), run(true));
  }

  /* Expectations-augmented Phillips curve: pi = pie - b(u - un) + v. */
  function phillips(p, shock, mode) {
    const run = (withShock) => {
      const out = { pi: [], pie: [], gap: [] };
      let prev = p.target, target = p.target;
      for (let t = 0; t < T; t++) {
        let v = 0, gap = 0;
        if (withShock && t >= T0 && t < T0 + shock.len) {
          if (shock.type === 'supply') v = shock.size;
          if (shock.type === 'demand') gap = shock.size;
        }
        if (withShock && shock.type === 'target' && t === T0) target = shock.to;
        let pie;
        if (mode === 'adaptive') pie = prev;
        else if (mode === 'anchored') pie = target + p.psi * (prev - target);
        else pie = target;
        if (withShock && shock.type === 'target' && mode !== 'rational' && t >= T0 && t < T0 + shock.len) gap = shock.gap || 0;
        const pi = pie - p.beta * gap + v;
        out.pi.push(pi); out.pie.push(pie); out.gap.push(gap);
        prev = pi;
      }
      return out;
    };
    return pair(run(false), run(true));
  }

  /* Bathtub model with optional hysteresis on the job-finding rate. */
  function bathtub(p, shock) {
    const run = (withShock) => {
      let { s, f } = p;
      let u = s / (s + f);
      const out = { u: [], un: [] };
      for (let t = 0; t < T; t++) {
        if (withShock && t === T0) { if (shock.type === 's') s = shock.to; if (shock.type === 'f') f = shock.to; }
        if (withShock && shock.type === 'recession') {
          if (t >= T0 && t < T0 + shock.len) { s = p.s * shock.mult; } else { s = p.s; }
        }
        const un = s / (s + f);
        out.u.push(100 * u); out.un.push(100 * un);
        u = u + s * (1 - u) - f * u;
        if (withShock && shock.type === 'recession' && shock.lambda > 0 && t >= T0) {
          // hysteresis: long spells lower the job-finding rate permanently a bit
          const gapNow = u - p.s / (p.s + p.f);
          f = Math.max(0.01, f - shock.lambda * Math.max(0, gapNow) * f);
        }
      }
      return out;
    };
    return pair(run(false), run(true));
  }

  function pair(base, shock) {
    const r = { t: [...Array(T).keys()], t0: T0 };
    for (const k of Object.keys(base)) r[k] = { base: base[k], shock: shock[k] };
    return r;
  }

  /* ---------- SVG chart ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  /* opts: {title, log, series:[{label, data, color, dash}], t0, yfmt, height} */
  function chart(host, opts) {
    host.innerHTML = '';
    const wrap = document.createElement('figure');
    wrap.className = 'chart';
    if (opts.title) { const c = document.createElement('figcaption'); c.textContent = opts.title; wrap.appendChild(c); }
    const svg = el('svg', { role: 'img', 'aria-label': opts.title || 'chart' });
    wrap.appendChild(svg); host.appendChild(wrap);
    const draw = () => {
      const W = Math.max(220, svg.clientWidth || host.clientWidth || 320);
      const H = opts.height || 190;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
      svg.innerHTML = '';
      const padL = 44, padR = 74, padT = 10, padB = 24;
      const tr = (v) => (opts.log ? Math.log(v) : v);
      const all = [];
      opts.series.forEach((s) => s.data.forEach((v) => { if (v != null && isFinite(tr(v))) all.push(tr(v)); }));
      let lo = Math.min(...all), hi = Math.max(...all);
      if (hi - lo < 1e-9) { lo -= 0.5; hi += 0.5; }
      const padY = (hi - lo) * 0.12; lo -= padY; hi += padY;
      const n = opts.series[0].data.length;
      const X = (i) => padL + (i / (n - 1)) * (W - padL - padR);
      const Y = (v) => padT + (1 - (tr(v) - lo) / (hi - lo)) * (H - padT - padB);
      svg.appendChild(el('line', { x1: padL, x2: W - padR, y1: H - padB, y2: H - padB, class: 'ax' }));
      svg.appendChild(el('line', { x1: padL, x2: padL, y1: padT, y2: H - padB, class: 'ax' }));
      if (opts.t0 != null) {
        svg.appendChild(el('line', { x1: X(opts.t0), x2: X(opts.t0), y1: padT, y2: H - padB, class: 'shockline' }));
        svg.appendChild(el('text', { x: X(opts.t0) + 4, y: H - padB - 6, class: 'tick' }, 't₀'));
      }
      svg.appendChild(el('text', { x: W - padR, y: H - 6, class: 'tick', 'text-anchor': 'end' }, 'time →'));
      const yl = opts.log ? 'log scale' : (opts.yfmt ? '' : '');
      if (!opts.log) {
        [lo + padY, hi - padY].forEach((v) => {
          svg.appendChild(el('text', { x: padL - 6, y: Y(v) + 4, class: 'tick', 'text-anchor': 'end' }, fmt(v, opts.yfmt)));
        });
      } else {
        svg.appendChild(el('text', { x: padL - 6, y: padT + 10, class: 'tick', 'text-anchor': 'end' }, 'log'));
      }
      const ends = [];
      opts.series.forEach((s) => {
        let d = '';
        let prev = null;
        s.data.forEach((v, i) => {
          if (v == null) return;
          if (prev != null && (opts.step || i === opts.t0)) d += 'L' + X(i).toFixed(1) + ' ' + Y(prev).toFixed(1);
          d += (d ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1);
          prev = v;
        });
        svg.appendChild(el('path', { d, class: 'ln', style: `stroke:${s.color}`, 'stroke-dasharray': s.dash ? '5 5' : 'none' }));
        const last = s.data[n - 1];
        ends.push({ y: Y(last), label: s.label, color: s.color });
      });
      ends.sort((p, q) => p.y - q.y);
      for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 13) ends[i].y = ends[i - 1].y + 13;
      ends.forEach((e) => svg.appendChild(el('text', { x: W - padR + 6, y: e.y + 4, class: 'lab', style: `fill:${e.color}` }, e.label)));
      void yl;
    };
    draw();
    if (window.ResizeObserver) { const ro = new ResizeObserver(draw); ro.observe(svg); }
    return wrap;
  }
  function fmt(v, f) {
    if (f === 'pct') return v.toFixed(1) + '%';
    return Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(2);
  }

  window.Sim = { solow, rnd, phillips, bathtub, chart, T, T0 };
})();
