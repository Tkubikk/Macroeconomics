/* App shell: routing, storage, views. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const B = window.BANK, TOPICS = window.TOPICS, Calc = window.Calc, Sim = window.Sim, EX = window.EXAMS;
  const topicName = (id) => (TOPICS.find((t) => t.id === id) || { title: id }).title;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- storage ---------- */
  const KEY = 'macro1-v1';
  let S = { examDate: '', sa: {}, calc: {}, scen: {}, deriv: {}, cards: {}, mocks: [], cur: null, days: {} };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const touch = () => { S.days[today()] = (S.days[today()] || 0) + 1; save(); };

  /* ---------- math ---------- */
  const tex = (el) => {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false });
    }
  };
  window.addEventListener('load', () => tex($('#view')));

  /* ---------- progress ---------- */
  function topicProgress(tid) {
    const sa = B.SHORT.filter((x) => x.topic === tid);
    const saDone = sa.filter((x) => (S.sa[x.id] || 0) >= x.rubric.length - 0.5).length;
    const calcs = Calc.gens.filter((g) => g.topic === tid);
    const calcDone = calcs.filter((g) => (S.calc[g.id] || {}).ok >= 2).length;
    const sc = B.SCEN.filter((s) => scenTopic(s) === tid);
    const scDone = sc.filter((s) => S.scen[s.id]).length;
    const tot = sa.length + calcs.length + sc.length;
    return tot ? Math.round((100 * (saDone + calcDone + scDone)) / tot) : 0;
  }
  function scenTopic(s) { return s.model === 'pc' ? 'pc' : s.model === 'bathtub' ? 'labour' : s.model === 'rnd' ? 'tech' : s.id.startsWith('sc-g') ? 'tech' : 'solow'; }

  /* ---------- router ---------- */
  const NAV = [['home', 'Overview'], ['learn', 'Learn'], ['graphs', 'Graphs'], ['calc', 'Calculations'], ['explain', 'Explain'], ['derive', 'Derivations'], ['cards', 'Flashcards'], ['mock', 'Mock exams'], ['sheet', 'Formula sheet']];
  function nav(active) {
    $('#nav').innerHTML = NAV.map(([h, l]) => `<a href="#${h}" ${active === h ? 'aria-current="page"' : ''}>${l}</a>`).join('');
  }
  function route() {
    const h = (location.hash || '#home').slice(1);
    const [base, ...rest] = h.split('-');
    const arg = rest.join('-');
    const views = { home, learn, graphs, calc, explain, derive, cards, mock, sheet };
    const v = views[base] || home;
    nav(views[base] ? base : 'home');
    const el = $('#view');
    el.innerHTML = '';
    v(el, arg);
    tex(el);
    window.scrollTo(0, 0);
    document.title = (NAV.find((n) => n[0] === base) || ['', 'Overview'])[1] + ' · Macro I final';
  }
  window.addEventListener('hashchange', route);

  /* ---------- home ---------- */
  function home(el) {
    const days = S.examDate ? Math.ceil((new Date(S.examDate + 'T09:00') - new Date()) / 864e5) : null;
    const weak = TOPICS.slice().filter((t) => t.pts > 0).sort((a, b) => topicProgress(a.id) - topicProgress(b.id) || b.pts - a.pts);
    const best = S.mocks.length ? Math.max(...S.mocks.map((m) => Math.round((100 * m.score) / m.max))) : null;
    const max = Math.max(...EX.BLUEPRINT.map((b) => b.pts));
    const link = { 1: 'explain', 2: 'derive', 3: 'graphs', 4: 'calc-ga', 5: 'graphs', 6: 'calc-money-full', 7: 'calc-bathtub-f' };
    el.innerHTML = `
<section class="hero">
  <div>
    <p class="kicker">JEB114 Macroeconomics I · IES FSV UK · winter 2026/27</p>
    <h1>${days == null ? 'Pick your exam date' : days > 1 ? `Final exam in ${days} days` : days === 1 ? 'Final exam tomorrow' : days === 0 ? 'Final exam today' : 'Exam date has passed'}</h1>
    <p class="lead">90 minutes, 90 points, 7 questions, closed book. You need <b>45 points</b> (50% of the final) to pass.</p>
    <form id="dateForm" class="row">
      <label for="exd">Exam date</label>
      <input id="exd" type="date" value="${esc(S.examDate)}">
      <button>Save</button>
    </form>
    <div class="stats">
      <span><b>${S.mocks.length}</b>mocks written${best != null ? `, best ${best}%` : ''}</span>
      <span><b>${Object.values(S.calc).reduce((a, c) => a + (c.ok || 0), 0)}</b>calculations solved</span>
      <span><b>${Object.keys(S.scen).length}/${B.SCEN.length}</b>shock paths predicted</span>
      <span><b>${Object.values(S.cards).filter((b) => b >= 3).length}/${B.CARDS.length}</b>flashcards known</span>
    </div>
    <div class="row gap">
      <a class="btn primary" href="#mock-official">Try the official mock</a>
      <a class="btn" href="#mock">Generate a new mock</a>
    </div>
  </div>
  <div class="panel">
    <h2>What the exam asks</h2>
    <div class="bars">${EX.BLUEPRINT.map((b) => `<a class="bar" href="#${link[b.n]}"><span class="bl">Q${b.n} · ${b.what}</span><span class="bt"><i style="width:${(100 * b.pts) / max}%"></i><b>${b.pts}</b></span></a>`).join('')}</div>
    <p class="muted small">Point split from the official mock. Click a row to practise that type.</p>
  </div>
</section>
<section>
  <h2>Plan for today</h2>
  <ol class="plan">
    <li><a href="#learn-${weak[0].id}"><b>Read: ${esc(weak[0].title)}</b><span>Your weakest exam topic (${topicProgress(weak[0].id)}% done, ≈${weak[0].pts} pts in the mock).</span></a></li>
    <li><a href="#graphs"><b>Predict 3 shock paths</b><span>Q3 and Q5 are 27 points of drawing. Guess the path, then compare with the simulation.</span></a></li>
    <li><a href="#calc"><b>Do 5 calculations</b><span>Fresh numbers every time, with worked solutions.</span></a></li>
    <li><a href="#cards"><b>20 flashcards</b><span>Closed book: definitions and formulas must be in your head.</span></a></li>
    <li><a href="#mock"><b>${best == null ? 'Write your first timed mock' : `Beat your best mock: ${best}%`}</b><span>Write on paper, then mark yourself with the solutions.</span></a></li>
  </ol>
</section>
<section>
  <h2>Topics</h2>
  <div class="grid">${TOPICS.map((t) => { const p = topicProgress(t.id); return `<a class="card topic" href="#learn-${t.id}"><b>${esc(t.title)}</b><span class="muted small">${esc(t.short)}</span><span class="meter"><i style="width:${p}%"></i></span><span class="small">${p}% practised${t.pts ? ` · ≈${t.pts} mock pts` : ''}</span></a>`; }).join('')}</div>
</section>`;
    $('#dateForm', el).addEventListener('submit', (e) => { e.preventDefault(); S.examDate = $('#exd', el).value; save(); route(); });
  }

  /* ---------- learn ---------- */
  function learn(el, id) {
    const t = TOPICS.find((x) => x.id === id);
    if (!t) {
      el.innerHTML = `<h1>Learn</h1><p class="lead">Each topic is condensed from the lectures and seminars, with what the exam asks and the traps people fall into.</p>
      <div class="grid">${TOPICS.map((x) => `<a class="card topic" href="#learn-${x.id}"><b>${esc(x.title)}</b><span class="muted small">${esc(x.lectures)}</span><span class="small">${esc(x.short)}</span></a>`).join('')}</div>`;
      return;
    }
    const i = TOPICS.indexOf(t);
    const sa = B.SHORT.filter((x) => x.topic === id), cg = Calc.gens.filter((g) => g.topic === id), sc = B.SCEN.filter((s) => scenTopic(s) === id), dv = B.DERIV.filter((d) => d.topic === id);
    el.innerHTML = `<p class="kicker">${esc(t.lectures)}</p><h1>${esc(t.title)}</h1>
<div class="cols"><article class="notes">${t.html}</article>
<aside>
  <div class="panel trap"><h3>Traps</h3><ul>${t.traps.map((x) => `<li>${x}</li>`).join('')}</ul></div>
  <div class="panel"><h3>Practise this topic</h3><ul class="links">
    ${sc.map((s) => `<li><a href="#graphs-${s.id}">Graph: ${esc(s.title)}</a></li>`).join('')}
    ${cg.map((g) => `<li><a href="#calc-${g.id}">Calc: ${esc(g.title)}</a></li>`).join('')}
    ${dv.map((d) => `<li><a href="#derive-${d.id}">Derive: ${esc(d.title)}</a></li>`).join('')}
    ${sa.length ? `<li><a href="#explain-${id}">Explain: ${sa.length} short questions</a></li>` : ''}
  </ul></div>
</aside></div>
<nav class="pager">${i > 0 ? `<a class="btn" href="#learn-${TOPICS[i - 1].id}">← ${esc(TOPICS[i - 1].title)}</a>` : '<span></span>'}${i < TOPICS.length - 1 ? `<a class="btn" href="#learn-${TOPICS[i + 1].id}">${esc(TOPICS[i + 1].title)} →</a>` : ''}</nav>`;
  }

  /* ---------- charts from a spec ---------- */
  function runSpec(spec) {
    if (spec.model === 'solow') return Sim.solow(spec.p, spec.shock);
    if (spec.model === 'rnd') return Sim.rnd(spec.p, spec.shock);
    if (spec.model === 'pc') return Sim.phillips(spec.p, spec.shock, spec.mode);
    return Sim.bathtub(spec.p, spec.shock);
  }
  const C_BASE = 'var(--sky)', C_SHOCK = 'var(--pink)';
  function drawSpec(host, spec) {
    const res = runSpec(spec);
    const box = document.createElement('div');
    box.className = spec.overlay ? 'charts one' : 'charts';
    host.appendChild(box);
    if (spec.overlay) {
      const d = document.createElement('div'); box.appendChild(d);
      Sim.chart(d, { title: spec.title, t0: res.t0, yfmt: 'pct', step: true, series: [{ label: 'π', data: res.pi.shock, color: C_SHOCK }, { label: 'πᵉ', data: res.pie.shock, color: C_BASE, dash: true }] });
      return;
    }
    (spec.vars || []).forEach(([k, label]) => {
      const d = document.createElement('div'); box.appendChild(d);
      Sim.chart(d, { title: label + (spec.log ? ' (log)' : ''), log: spec.log, step: spec.model === 'pc', t0: res.t0, yfmt: spec.model === 'pc' || spec.model === 'bathtub' ? 'pct' : '', series: [{ label: 'baseline', data: res[k].base, color: C_BASE, dash: true }, { label: 'shock', data: res[k].shock, color: C_SHOCK }] });
    });
  }
  const scenSpec = (s, over) => ({ model: s.model, mode: s.mode, p: s.p, shock: s.shock, vars: s.vars, log: s.model === 'solow' || s.model === 'rnd', overlay: s.model === 'pc', title: 'Inflation π and expected inflation πᵉ after the shock', ...over });

  /* ---------- graphs ---------- */
  function graphs(el, id) {
    const s = B.SCEN.find((x) => x.id === id);
    if (!s) {
      const groups = [['Solow model', (x) => x.model === 'solow' && !x.id.startsWith('sc-g')], ['Solow with technology', (x) => x.id.startsWith('sc-g')], ['R&D model (endogenous growth)', (x) => x.model === 'rnd'], ['Phillips curve', (x) => x.model === 'pc'], ['Labour market', (x) => x.model === 'bathtub']];
      const done = B.SCEN.filter((x) => S.scen[x.id]).length;
      el.innerHTML = `<h1>Graphs: predict the path</h1>
<p class="lead">Exam questions 3 and 5 ask you to draw how variables move after a shock (27 of 90 points). For each scenario, decide what every variable does on impact and in the long run, then check against a simulation of the model. ${done}/${B.SCEN.length} solved.</p>
<p class="muted">Drawing rules: capital and unemployment are stocks and never jump after a parameter change. On a log scale constant growth is a straight line: a level effect is a parallel shift, a growth effect changes the slope.</p>
${groups.map(([g, fn]) => `<h2>${g}</h2><div class="grid">${B.SCEN.filter(fn).map((x) => `<a class="card" href="#graphs-${x.id}"><b>${esc(x.title)}</b><span class="small">${S.scen[x.id] ? '✓ solved' : 'not tried'}</span></a>`).join('')}</div>`).join('')}`;
      return;
    }
    const opts = (arr, name) => `<option value="">${name}</option>` + arr.map((o) => `<option>${esc(o)}</option>`).join('');
    el.innerHTML = `<p class="kicker"><a href="#graphs">Graphs</a></p><h1>${esc(s.title)}</h1>
<p class="lead">${esc(s.setup)}</p>
<form id="pred" class="pred">${s.vars.map(([k, l]) => `<fieldset><legend>${esc(l)}</legend>
<label>On impact<select name="${k}-i">${opts(B.IMP, 'choose')}</select></label>
<label>Long run, compared with before<select name="${k}-l">${opts(s.lrOpts, 'choose')}</select></label><span class="fb" id="fb-${k}"></span></fieldset>`).join('')}
<div class="row gap"><button class="primary">Check and show the graph</button><button type="button" id="skip">Just show me</button></div></form>
<div id="out"></div>`;
    const show = (check) => {
      let all = true;
      s.vars.forEach(([k]) => {
        const [imp, lr] = s.ans[k];
        const gi = $(`[name="${k}-i"]`, el).value, gl = $(`[name="${k}-l"]`, el).value;
        const ok1 = gi === imp, ok2 = gl === s.lrOpts[lr];
        all = all && ok1 && ok2;
        $('#fb-' + k, el).innerHTML = check ? `${ok1 ? '✓' : '✗'} impact: ${esc(imp)} · ${ok2 ? '✓' : '✗'} long run: ${esc(s.lrOpts[lr])}` : `impact: ${esc(imp)} · long run: ${esc(s.lrOpts[lr])}`;
        $('#fb-' + k, el).className = 'fb ' + (check ? (ok1 && ok2 ? 'ok' : 'bad') : '');
      });
      if (check && all) { S.scen[s.id] = 1; touch(); }
      const out = $('#out', el);
      out.innerHTML = `<div class="panel"><h2>${check ? (all ? 'All correct.' : 'Compare with the model') : 'The model says'}</h2><p>${esc(s.explain)}</p><p class="muted small">${s.model === 'pc' ? 'Solid: actual inflation. Dashed: expected inflation. Both start at the 2% target.' : 'Dashed: baseline without the shock. Solid: after the shock at t₀.'}</p></div>`;
      drawSpec(out, scenSpec(s));
      const lab = document.createElement('div'); lab.className = 'panel'; out.appendChild(lab); labControls(lab, s);
      const i = B.SCEN.indexOf(s), nx = B.SCEN[(i + 1) % B.SCEN.length];
      out.insertAdjacentHTML('beforeend', `<nav class="pager"><span></span><a class="btn primary" href="#graphs-${nx.id}">Next: ${esc(nx.title)} →</a></nav>`);
    };
    $('#pred', el).addEventListener('submit', (e) => { e.preventDefault(); show(true); });
    $('#skip', el).addEventListener('click', () => show(false));
  }

  /* shock lab: sliders on the scenario's parameters */
  const RANGES = { s: [0.05, 0.6, 0.01, 'saving rate s'], d: [0.02, 0.2, 0.01, 'depreciation δ'], a: [0.2, 0.6, 0.01, 'capital share α'], n: [0, 0.04, 0.005, 'population growth n'], g: [0, 0.05, 0.005, 'technology growth g'], z: [0.01, 0.1, 0.005, 'research productivity z'], l: [0.05, 0.6, 0.01, 'R&D share ℓ'], psi: [0, 0.95, 0.05, 'anchoring ψ'], beta: [0.1, 1.5, 0.1, 'slope β'], f: [0.03, 0.4, 0.01, 'job-finding f'] };
  function labControls(host, s) {
    const p = { ...s.p }, sh = { ...s.shock };
    const shockKey = 'to' in sh && sh.type !== 'target' ? 'to' : 'size' in sh ? 'size' : null;
    host.innerHTML = `<h3>Shock lab</h3><p class="small muted">Change the parameters and the size of the shock to see what drives the shape.</p><div class="sliders"></div><div class="labout"></div>`;
    const sl = $('.sliders', host), out = $('.labout', host);
    const keys = Object.keys(p).filter((k) => RANGES[k]);
    const rows = keys.map((k) => [k, p, RANGES[k]]);
    if (shockKey) {
      const base = RANGES[sh.type] || (sh.type === 'A' ? [0.8, 1.3, 0.01, 'new A (multiple)'] : sh.type === 'K' ? [0.05, 0.6, 0.05, 'share of capital destroyed'] : [0.5, 4, 0.5, 'shock size (pp)']);
      rows.push([shockKey, sh, [base[0], base[1], base[2], 'shock: ' + (sh.type === 'A' ? 'new A (multiple)' : sh.type === 'K' ? 'share destroyed' : shockKey === 'size' ? 'size (pp)' : 'new ' + base[3])]]);
    }
    sl.innerHTML = rows.map(([k, obj, rg], i) => `<label>${rg[3]} <output id="o${i}">${+obj[k].toFixed(3)}</output><input type="range" data-i="${i}" min="${rg[0]}" max="${rg[1]}" step="${rg[2]}" value="${obj[k]}"></label>`).join('');
    const draw = () => { out.innerHTML = ''; drawSpec(out, scenSpec(s, { p, shock: sh })); };
    sl.addEventListener('input', (e) => { const i = +e.target.dataset.i; const [k, obj] = rows[i]; obj[k] = +e.target.value; $('#o' + i, sl).textContent = +obj[k].toFixed(3); draw(); });
    draw();
  }

  /* ---------- calculations ---------- */
  function calc(el, id) {
    const g = Calc.gens.find((x) => x.id === id);
    if (!g) {
      const byT = TOPICS.filter((t) => Calc.gens.some((x) => x.topic === t.id));
      el.innerHTML = `<h1>Calculations</h1><p class="lead">Every drill draws new numbers, checks your answer (1% tolerance) and shows a worked solution. A drill counts as mastered after two correct solves.</p>
      ${byT.map((t) => `<h2>${esc(t.title)}</h2><div class="grid">${Calc.gens.filter((x) => x.topic === t.id).map((x) => { const st = S.calc[x.id] || {}; return `<a class="card" href="#calc-${x.id}"><b>${esc(x.title)}</b><span class="small">${st.ok ? `${st.ok} solved` : 'not tried'}</span></a>`; }).join('')}</div>`).join('')}`;
      return;
    }
    const st = S.calc[g.id] || (S.calc[g.id] = { ok: 0, tries: 0 });
    const render = () => {
      const p = g.gen();
      el.innerHTML = `<p class="kicker"><a href="#calc">Calculations</a> · ${esc(topicName(g.topic))}</p><h1>${esc(g.title)}</h1>
<div class="panel"><p class="q">${p.q}</p>
<form id="cf" class="answers">${p.parts.map((x, i) => `<label>${esc(x.label)}<input inputmode="decimal" autocomplete="off" name="a${i}"></label>`).join('')}
<div class="row gap"><button class="primary">Check</button><button type="button" id="new">New numbers</button><button type="button" id="sol">Show solution</button></div></form>
<div id="res"></div></div><p class="small muted">Solved correctly ${st.ok} times. Use a dot or comma for decimals; percentages as plain numbers (9 for 9%).</p>`;
      tex(el);
      const showSol = (txt) => { const res = $('#res', el); res.innerHTML = `${txt || ''}<div class="sol">${p.sol}</div>`; tex(res); };
      $('#cf', el).addEventListener('submit', (e) => {
        e.preventDefault();
        let all = true;
        p.parts.forEach((x, i) => { const inp = $(`[name=a${i}]`, el); const ok = Calc.check(inp.value, x.ans); all = all && ok; inp.className = ok ? 'ok' : 'bad'; });
        st.tries++; if (all) st.ok++; save(); touch();
        showSol(all ? '<p class="okmsg">Correct.</p>' : `<p class="badmsg">Not quite. Expected: ${p.parts.map((x) => `${esc(x.label)} = ${+x.ans.toFixed(3)}`).join(', ')}</p>`);
      });
      $('#new', el).addEventListener('click', render);
      $('#sol', el).addEventListener('click', () => showSol(''));
    };
    render();
  }

  /* ---------- explain (short answers) ---------- */
  function explain(el, arg) {
    const pool = arg && TOPICS.some((t) => t.id === arg) ? B.SHORT.filter((x) => x.topic === arg) : B.SHORT;
    const q = B.SHORT.find((x) => x.id === arg) || pool.slice().sort((a, b) => (S.sa[a.id] || 0) / a.rubric.length - (S.sa[b.id] || 0) / b.rubric.length || Math.random() - 0.5)[0];
    const done = B.SHORT.filter((x) => (S.sa[x.id] || 0) >= x.rubric.length - 0.5).length;
    el.innerHTML = `<h1>Explain it</h1>
<p class="lead">Question 1 and most of question 7 are short written answers (about 30 points). Answer in a few sentences, then tick each point of the model answer you actually made. The weakest questions come back first.</p>
<div class="row gap filters"><a class="chip ${!arg ? 'on' : ''}" href="#explain">All topics</a>${TOPICS.filter((t) => B.SHORT.some((x) => x.topic === t.id)).map((t) => `<a class="chip ${arg === t.id ? 'on' : ''}" href="#explain-${t.id}">${esc(t.title)}</a>`).join('')}</div>
<div class="panel"><p class="kicker">${esc(topicName(q.topic))} · ${q.rubric.length} points</p><p class="q">${q.q}</p>
<textarea id="ans" rows="6" placeholder="Write your answer as you would in the exam."></textarea>
<div class="row gap"><button class="primary" id="rev">Show model answer</button></div><div id="mod"></div></div>
<p class="small muted">${done}/${B.SHORT.length} questions answered with full marks.</p>`;
    $('#rev', el).addEventListener('click', () => {
      const m = $('#mod', el);
      m.innerHTML = `<h3>Model answer: tick what you covered</h3><ul class="rubric">${q.rubric.map((x, i) => `<li><label><input type="checkbox" data-i="${i}"><span>${x}</span></label></li>`).join('')}</ul>
      <div class="row gap"><button class="primary" id="mark">Save my score</button><span id="sc" class="small"></span></div>`;
      tex(m);
      $('#mark', el).addEventListener('click', () => {
        const n = m.querySelectorAll('input:checked').length;
        S.sa[q.id] = Math.max(S.sa[q.id] || 0, n); save(); touch();
        const next = arg && !B.SHORT.some((x) => x.id === arg) ? `#explain-${arg}` : '#explain';
        $('#sc', el).innerHTML = `${n}/${q.rubric.length} points. <a href="${next}" id="nx">Next question →</a>`;
        $('#nx', el).addEventListener('click', (e) => { if (location.hash === next) { e.preventDefault(); route(); } });
      });
    });
  }

  /* ---------- derivations ---------- */
  function derive(el, id) {
    const d = B.DERIV.find((x) => x.id === id);
    if (!d) {
      el.innerHTML = `<h1>Derivations</h1><p class="lead">Question 2 (15 pts) and part of question 4 ask you to derive an equation. Try each step yourself on paper before revealing it.</p>
      <div class="grid">${B.DERIV.map((x) => `<a class="card" href="#derive-${x.id}"><b>${esc(x.title)}</b><span class="small muted">${esc(topicName(x.topic))}${S.deriv[x.id] ? ' · ✓ done' : ''}</span></a>`).join('')}</div>`;
      return;
    }
    let shown = 0;
    el.innerHTML = `<p class="kicker"><a href="#derive">Derivations</a> · ${esc(topicName(d.topic))}</p><h1>${esc(d.title)}</h1>
<div class="panel"><p><b>Given:</b> ${d.given}</p><ol class="steps" id="steps"></ol>
<div class="row gap"><button class="primary" id="nx">Reveal step 1 of ${d.steps.length}</button><button id="all">Show all</button></div></div>`;
    const add = () => {
      const li = document.createElement('li'); li.innerHTML = d.steps[shown]; $('#steps', el).appendChild(li); tex(li); shown++;
      const b = $('#nx', el);
      if (shown >= d.steps.length) { b.textContent = 'Done'; b.disabled = true; S.deriv[d.id] = 1; save(); touch(); } else b.textContent = `Reveal step ${shown + 1} of ${d.steps.length}`;
    };
    $('#nx', el).addEventListener('click', add);
    $('#all', el).addEventListener('click', () => { while (shown < d.steps.length) add(); });
  }

  /* ---------- flashcards (Leitner boxes) ---------- */
  function cards(el) {
    const box = (i) => (S.cards[i] || 1);
    const order = B.CARDS.map((c, i) => i).sort((a, b) => box(a) - box(b) || Math.random() - 0.5);
    let k = 0;
    const counts = [1, 2, 3, 4, 5].map((n) => B.CARDS.filter((c, i) => box(i) === n).length);
    el.innerHTML = `<h1>Flashcards</h1><p class="lead">The exam is closed book. Cards you know move up a box and come back less often; cards you miss go back to box 1.</p>
<div class="boxes">${counts.map((c, i) => `<span><b>${c}</b> box ${i + 1}</span>`).join('')}</div>
<div class="flash" id="fc" tabindex="0"></div>
<div class="row gap center"><button id="again">Again</button><button class="primary" id="flip">Show answer</button><button id="knew">Knew it</button></div>`;
    const fc = $('#fc', el);
    let flipped = false;
    const show = () => { const c = B.CARDS[order[k % order.length]]; flipped = false; fc.innerHTML = `<p class="front">${c[0]}</p><p class="back" hidden>${c[1]}</p><p class="small muted">box ${box(order[k % order.length])}</p>`; tex(fc); };
    const flip = () => { flipped = !flipped; $('.back', fc).hidden = !flipped; };
    const grade = (up) => { const i = order[k % order.length]; S.cards[i] = up ? Math.min(5, box(i) + 1) : 1; save(); touch(); k++; show(); };
    $('#flip', el).addEventListener('click', flip); fc.addEventListener('click', flip);
    $('#knew', el).addEventListener('click', () => grade(true)); $('#again', el).addEventListener('click', () => grade(false));
    fc.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); flip(); } if (e.key === 'ArrowRight') grade(true); if (e.key === 'ArrowLeft') grade(false); });
    show();
  }

  /* ---------- mock exams ---------- */
  let timerId = null;
  function mock(el, arg) {
    clearInterval(timerId);
    if (!arg) {
      el.innerHTML = `<h1>Mock exams</h1><p class="lead">Same blueprint as the real exam: 7 questions, 90 points, 90 minutes. Write on paper as in the exam, then mark yourself with the solutions. Pass line: 45 points.</p>
<div class="grid two">
  <a class="card big" href="#mock-official"><b>Official mock final</b><span>The mock from the course, with full worked solutions and graphs.</span></a>
  <a class="card big" href="#mock-new"><b>Generate a practice mock</b><span>New questions in the same 7 slots, new numbers, new shocks.</span></a>
</div>
${S.cur ? `<p><a class="btn primary" href="#mock-resume">Resume the mock in progress (${esc(S.cur.exam.title)})</a></p>` : ''}
<h2>Your attempts</h2>${S.mocks.length ? `<div class="attempts">${S.mocks.slice().reverse().map((m) => `<div class="att"><span>${esc(m.date)} · ${esc(m.title)}</span><span class="meter"><i style="width:${(100 * m.score) / m.max}%" class="${m.score >= m.max / 2 ? '' : 'low'}"></i></span><b>${m.score}/${m.max}</b></div>`).join('')}</div>` : '<p class="muted">No attempts yet.</p>'}`;
      return;
    }
    if (arg === 'new') { const n = S.mocks.filter((m) => m.id.startsWith('gen')).length + 1; S.cur = { exam: EX.generate(n), start: Date.now(), marked: false, pts: {} }; save(); location.hash = '#mock-resume'; return; }
    if (arg === 'official') { if (!S.cur || S.cur.exam.id !== 'official') { S.cur = { exam: EX.OFFICIAL, start: Date.now(), marked: false, pts: {} }; save(); } location.hash = '#mock-resume'; return; }
    if (!S.cur) { location.hash = '#mock'; return; }
    runExam(el, S.cur);
  }

  function runExam(el, cur) {
    const ex = cur.exam;
    const max = ex.questions.reduce((s, q) => s + q.pts, 0);
    el.innerHTML = `<div class="examhead"><div><p class="kicker"><a href="#mock">Mock exams</a></p><h1>${esc(ex.title)}</h1></div>
<div class="timer" id="tm"></div></div>
<p class="muted">${cur.marked ? 'Marking mode: compare with the solutions and give yourself points for each part.' : 'Closed book, calculator allowed. Draw graphs on paper. When the time is up or you are done, press “Finish and mark”.'}</p>
<div id="qs">${ex.questions.map((q) => `<section class="panel exq"><h2>${q.n}. ${esc(q.title)} <span class="pts">${q.pts} pts</span></h2>${q.intro ? `<p>${q.intro}</p>` : ''}
${q.parts.map((p, j) => { const key = q.n + '-' + j; return `<div class="part"><p><b>(${esc(p.label)})</b> <span class="pts">${p.pts} pts</span> ${p.q}</p>
${cur.marked ? `<div class="sol">${p.sol || ''}<div class="ch" data-q="${q.n}" data-j="${j}"></div></div><div class="score" data-k="${key}">${Array.from({ length: p.pts * 2 + 1 }, (_, v) => v / 2).filter((v) => v % 1 === 0 || p.pts <= 4).map((v) => `<button type="button" data-v="${v}" class="${cur.pts[key] === v ? 'on' : ''}">${v}</button>`).join('')}</div>` : ''}</div>`; }).join('')}</section>`).join('')}</div>
<div class="row gap">${cur.marked ? `<span class="big" id="tot"></span><button class="primary" id="saveex">Save result</button><button id="discard">Discard</button>` : '<button class="primary" id="fin">Finish and mark</button><button id="discard">Quit this mock</button>'}</div>`;
    if (cur.marked) {
      el.querySelectorAll('.ch').forEach((c) => { const p = ex.questions.find((q) => q.n === +c.dataset.q).parts[+c.dataset.j]; (p.charts || []).forEach((sp) => drawSpec(c, sp)); });
      const tot = () => { const s = Object.values(cur.pts).reduce((a, b) => a + b, 0); $('#tot', el).textContent = `${s} / ${max} points · ${s >= max / 2 ? 'pass' : 'below the 50% line'}`; };
      el.querySelectorAll('.score').forEach((sc) => sc.addEventListener('click', (e) => { const v = e.target.dataset.v; if (v == null) return; cur.pts[sc.dataset.k] = +v; sc.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === e.target)); save(); tot(); }));
      tot();
      $('#saveex', el).addEventListener('click', () => { const s = Object.values(cur.pts).reduce((a, b) => a + b, 0); S.mocks.push({ id: ex.id, title: ex.title, date: today(), score: s, max }); S.cur = null; save(); touch(); location.hash = '#mock'; });
    } else {
      $('#fin', el).addEventListener('click', () => { cur.marked = true; save(); route(); });
      const tm = $('#tm', el);
      const tick = () => { const left = ex.minutes * 60 - Math.floor((Date.now() - cur.start) / 1000); const m = Math.floor(Math.abs(left) / 60), s = Math.abs(left) % 60; tm.textContent = (left < 0 ? '+' : '') + `${m}:${String(s).padStart(2, '0')}`; tm.className = 'timer' + (left < 600 ? ' warn' : ''); };
      tick(); timerId = setInterval(tick, 1000);
    }
    $('#discard', el).addEventListener('click', () => { S.cur = null; save(); location.hash = '#mock'; });
  }

  /* ---------- formula sheet ---------- */
  function sheet(el) {
    const rows = [
      ['National accounts', [r('Y=C+I+G+NX'), r('VA=\\text{sales}-\\text{intermediate inputs}'), r('GNP=GDP+NFP,\\ NNP=GNP-\\text{depr.}'), r('Y_d=Y-T+TR'), r('\\text{Deflator}=100\\cdot\\frac{\\sum p_tq_t}{\\sum p_0q_t}\\ \\text{(Paasche)}'), r('CPI=\\frac{\\sum p_tq_0}{\\sum p_0q_0}\\ \\text{(Laspeyres)}'), r('UR=\\frac{U}{E+U},\\ LFPR=\\frac{LF}{\\text{pop}}')]],
      ['Production', [r('Y=AK^{\\alpha}L^{1-\\alpha}'), r('r=MPK=\\alpha\\frac YK,\\ w=MPL=(1-\\alpha)\\frac YL'), r('rK+wL=Y')]],
      ['Solow', [r('\\Delta k=sf(k)-(\\delta+n)k'), r('k^*=\\left(\\frac{sA}{\\delta+n}\\right)^{\\frac1{1-\\alpha}}'), r("f'(k_{GR})=\\delta+n,\\ s_{GR}=\\alpha"), r('\\Delta\\tilde k=sf(\\tilde k)-(n+g+\\delta)\\tilde k'), r('g_{Y/L}=g,\\ g_Y=n+g\\ \\text{on the BGP}')]],
      ['Endogenous growth', [r('y=Ak\\Rightarrow g=sA-\\delta'), r('\\Delta A=zAL_a,\\ g_A=z\\ell L'), r('g_{Y/L}=\\frac{g_A}{1-\\alpha}'), r('g_Y=g_A+\\alpha g_K+(1-\\alpha)g_L'), r('g_E=\\frac{g_A}{1-\\alpha},\\ g_A=\\alpha g_r+(1-\\alpha)g_w')]],
      ['Labour', [r('u=\\frac{s}{s+f},\\ f=\\frac{s(1-u)}{u}'), r('u^n_{t+1}=u^n_t+\\lambda(u_t-u^n_t)'), r('M=A\\sqrt{UV},\\ \\theta=V/U')]],
      ['Money', [r('MV=PY,\\ \\pi\\approx g_M+g_V-g_Y'), r('(1+i)=(1+r)(1+\\pi),\\ i\\approx r+\\pi^e'), r('(M/P)^d=L(i,Y)'), r('\\text{inflation tax}=\\pi\\frac MP,\\ \\text{seigniorage}=g_M\\frac MP')]],
      ['AS and Phillips curve', [r('y=\\bar y+\\alpha(P-P^e),\\ \\alpha=\\frac{s}{(1-s)a}'), r('\\pi_t=\\pi^e_t-\\beta(u_t-u^n)+\\nu_t'), r('\\text{adaptive: }\\pi^e_t=\\pi_{t-1}'), r('\\text{anchored: }\\pi^e_t-\\pi^*=\\psi(\\pi_{t-1}-\\pi^*)'), r('Y-\\bar Y=-\\beta(u-u^n)\\ \\text{(Okun)}')]],
    ];
    el.innerHTML = `<h1>Formula sheet</h1><p class="lead">Everything you must know by heart. The exam is closed book: cover the right side and recite.</p>
<div class="sheet">${rows.map(([h, fs]) => `<section class="panel"><h2>${h}</h2>${fs.map((x) => `<p>\\(${x}\\)</p>`).join('')}</section>`).join('')}</div>`;
  }
  function r(s) { return s; }

  route();
}
