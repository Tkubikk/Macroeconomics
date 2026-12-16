/* Mock exams: the official mock with full solutions, and a generator that follows the same 7-question blueprint. */
(function () {
  const r = String.raw;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const B = window.BANK;
  const scen = (id) => B.SCEN.find((s) => s.id === id);
  const ul = (items) => '<ul>' + items.map((x) => `<li>${x}</li>`).join('') + '</ul>';

  const BLUEPRINT = [
    { n: 1, pts: 15, what: 'Short theory questions (4 × 3–4 pts)' },
    { n: 2, pts: 15, what: 'Derive a model equation + comparative statics' },
    { n: 3, pts: 12, what: 'Draw dynamic paths of a growth model after a shock' },
    { n: 4, pts: 7, what: 'Growth accounting: derive + compute' },
    { n: 5, pts: 15, what: 'Phillips curve paths under two expectation schemes' },
    { n: 6, pts: 10, what: 'Money: QTM, Fisher, inflation tax, seigniorage' },
    { n: 7, pts: 16, what: 'Labour market: bathtub + 3 explain questions' },
  ];

  /* ---------- official mock ---------- */
  const pcCharts = (shock) => [
    { model: 'pc', mode: 'adaptive', p: { target: 2, psi: 0.5, beta: 0.5 }, shock, overlay: true, title: '(a) adaptive expectations' },
    { model: 'pc', mode: 'anchored', p: { target: 2, psi: 0.5, beta: 0.5 }, shock, overlay: true, title: '(b) anchored expectations, ψ = 0.5' },
  ];
  const growthCharts = (s) => [{ model: s.model, p: s.p, shock: s.shock, vars: s.vars, log: true }];

  const OFFICIAL = {
    id: 'official', title: 'Official mock final exam (solved)', minutes: 90,
    questions: [
      {
        n: 1, pts: 15, title: 'Short questions', parts: [
          { label: 'a', pts: 4, q: B.SHORT.find((x) => x.id === 'sa1').q, sol: ul(B.SHORT.find((x) => x.id === 'sa1').rubric) },
          { label: 'b', pts: 3, q: 'What is the meaning of the golden rule in the Solow model?', sol: ul(B.SHORT.find((x) => x.id === 'sa7').rubric) },
          { label: 'c', pts: 4, q: B.SHORT.find((x) => x.id === 'sa23').q, sol: ul(B.SHORT.find((x) => x.id === 'sa23').rubric) },
          { label: 'd', pts: 4, q: 'Consider a police officer in the street of Brno. How do we determine the prices of his services that would enter GDP of the country in a certain year?', sol: ul(B.SHORT.find((x) => x.id === 'sa2').rubric) },
        ],
      },
      {
        n: 2, pts: 15, title: 'Aggregate supply from sticky prices',
        intro: r`Flexible-price firms (share \(1-s\)) set \(p_{1,t}=P_t+\alpha(y_t-\bar y_t)\); sticky-price firms (share \(s\)) set \(p_{2,t}=P^e_t\).`,
        parts: [
          { label: 'a', pts: 5, q: 'Derive the aggregate supply curve.', sol: r`\(P_t=s P^e_t+(1-s)\big[P_t+\alpha(y_t-\bar y_t)\big]\Rightarrow sP_t=sP^e_t+(1-s)\alpha(y_t-\bar y_t)\)
\[P_t=P^e_t+\frac{(1-s)\alpha}{s}(y_t-\bar y_t)\quad\Longleftrightarrow\quad y_t=\bar y_t+\frac{s}{(1-s)\alpha}\,(P_t-P^e_t).\]
Note: in this exam the price-setting parameter is called \(\alpha\); the AS coefficient is \(s/((1-s)\alpha)\).` },
          { label: 'b', pts: 2, q: 'Explain what the equation says.', sol: 'Output deviates from its natural level only when the price level differs from what firms expected. Price level above expectations is associated with output above natural; when expectations are correct, y = ȳ (long-run AS). Higher expected prices shift the curve up. It describes an association, not causation.' },
          { label: 'c', pts: 4, q: r`Provide comparative statics for \(\alpha\) and \(s\).`, sol: r`Let \(\theta=\frac{s}{(1-s)\alpha}\) (response of output to a price surprise; slope of AS in (y, P) space is \(1/\theta\)).
<ul><li>\(\partial\theta/\partial\alpha=-\frac{s}{(1-s)\alpha^2}<0\): higher \(\alpha\) → AS steeper.</li>
<li>\(\partial\theta/\partial s=\frac{1}{(1-s)^2\alpha}>0\): more sticky firms → AS flatter.</li>
<li>Limits: \(s\to0\) vertical (classical), \(s\to1\) horizontal (Keynesian); \(\alpha\to0\) horizontal.</li></ul>` },
          { label: 'd', pts: 4, q: 'Explain the intuition for the comparative statics.', sol: ul(['Higher α: flexible firms raise prices strongly when demand is high, so demand shows up mostly in prices, little in output: steep AS.', 'Higher s: more firms cannot change prices; flexible firms also react less because they care about relative prices. The price level responds little, quantities adjust instead: flat AS, demand shocks have big real effects.', 'Fully flexible economy (s = 0): prices do all the adjusting, money is neutral even in the short run.']) },
        ],
      },
      {
        n: 3, pts: 12, title: 'Endogenous growth with an R&D sector',
        intro: r`\(Y_t=A_tK_t^{\alpha}L_{y,t}^{1-\alpha}\), \(\Delta K_{t+1}=sY_t-\delta K_t\), \(\Delta A_{t+1}=zA_tL_{a,t}\), \(L=L_y+L_a\), \(L_a=\ell L\), \(L\) constant. On the BGP, at \(t_0\) the R&D share \(\ell\) permanently increases.`,
        parts: [
          { label: 'a', pts: 6, q: 'Draw the dynamic paths of Y/L, C/L, I/L and K/L on log scales, with baseline and post-shock trajectories.', sol: 'Dashed = baseline, solid = after the shock (simulated with s = 0.2, α = 1/3, ℓ: 0.2 → 0.4).', charts: growthCharts(scen('sc-rnd-l')) },
          { label: 'b', pts: 3, q: 'Explain the intuition: immediate impact, transition, long run.', sol: ul(['Impact: workers move from goods production to R&D, L_y falls, so Y/L jumps down; C/L and I/L are fixed shares of Y and jump down too. K/L is a stock and does not jump.', 'Transition: g_A = zℓL is now higher, so output grows faster than before and crosses the baseline after some years. Capital first grows slightly more slowly (less output to invest), then accelerates.', 'Long run: new BGP with g_{Y/L} = zℓL/(1−α), higher than before, for all four variables: a steeper line on the log scale, permanently above the old path.']) },
          { label: 'c', pts: 3, q: 'How do the long-run effects differ from a permanent increase in the saving rate? Why?', sol: ul(['Higher s: level effect only. Output does not drop (consumption does), growth is temporarily faster, then returns to the same slope on a parallel higher path.', 'Higher ℓ: growth effect, the slope itself increases for ever.', 'Why: capital has diminishing returns and depreciates, so more saving eventually only maintains a higher k; ideas are non-rival with no diminishing returns in the R&D equation, so more researchers raise the growth rate of A permanently.']) },
        ],
      },
      {
        n: 4, pts: 7, title: 'Growth accounting', intro: r`\(Y=AK^{\alpha}L^{1-\alpha}\).`,
        parts: [
          { label: 'a', pts: 3, q: 'Derive the growth accounting equation; explain the concept and each term.', sol: r`Logs: \(\ln Y=\ln A+\alpha\ln K+(1-\alpha)\ln L\); differentiate over time: \[g_Y=g_A+\alpha g_K+(1-\alpha)g_L.\] Growth accounting splits output growth into contributions of inputs; each input's growth is weighted by its income share (α ≈ capital share, 1 − α labour share). \(g_A\) is TFP growth, the part not explained by more inputs.` },
          { label: 'b', pts: 2, q: r`Output grows 3%, capital 4%, labour 1%, \(\alpha=0.3\). Compute TFP growth.`, sol: r`\(g_A=3-0.3\cdot4-0.7\cdot1=3-1.2-0.7=1.1\%\).` },
          { label: 'c', pts: 2, q: 'Why is TFP computed as a residual, and what does it capture besides technology?', sol: ul(B.SHORT.find((x) => x.id === 'sa14').rubric) },
        ],
      },
      {
        n: 5, pts: 15, title: 'Phillips curve and a supply shock',
        intro: r`\(\pi_t=\pi^e_t-\beta(u_t-u^n)+\nu_t\). A positive one-period supply shock \(\nu_t>0\).`,
        parts: [
          { label: 'a', pts: 7, q: r`Draw inflation and expected inflation under (a) adaptive \(\pi^e_t=\pi_{t-1}\) and (b) anchored \(\pi^e_t-\pi^*=\psi(\pi_{t-1}-\pi^*)\) expectations.`, sol: r`Assume \(u=u^n\) throughout, \(\pi^*=2\%\), \(\nu=1\) pp, \(\psi=0.5\).`, charts: pcCharts({ type: 'supply', size: 1, len: 1 }) },
          { label: 'b', pts: 4, q: 'Explain the paths in both cases.', sol: ul([r`Both: in the shock period \(\pi\) jumps by \(\nu\) to 3%; \(\pi^e\) was formed earlier and stays at 2%.`, r`Adaptive: next period \(\pi^e=3\%\), no shock, no slack, so \(\pi=\pi^e=3\%\), and so on for ever. Expected inflation follows actual with a one-period lag.`, r`Anchored: \(\pi^e_2=2+0.5\cdot1=2.5\%=\pi_2\), then 2.25%, 2.125% … converging back to 2%. From the period after the shock \(\pi=\pi^e\).`]) },
          { label: 'c', pts: 4, q: 'State and explain the qualitative differences between the two paths.', sol: ul(['Adaptive: the temporary shock has a permanent effect (full inertia, unit root): agents extrapolate past inflation and nothing pulls them back. Getting back to 2% needs a recession (costly disinflation) or an opposite shock.', 'Anchored: the effect is temporary. A credible target pulls expectations back; ψ < 1 determines the speed (smaller ψ, faster return).', 'Lesson: well-anchored expectations reduce inflation persistence and the cost of stabilising inflation (1970s vs 2020s).']) },
        ],
      },
      {
        n: 6, pts: 10, title: 'Money, inflation and seigniorage', intro: r`Constant velocity, \(g_M=12\%\), \(g_Y=3\%\).`,
        parts: [
          { label: 'a', pts: 2, q: r`Using \(\pi=g_M-g_Y\), compute long-run inflation.`, sol: r`\(\pi=12-3=9\%\).` },
          { label: 'b', pts: 3, q: r`With a long-run real rate \(r=2\%\), use the Fisher equation to compute \(i\).`, sol: r`\(i\approx r+\pi=2+9=11\%\) (exact: \(1.02\cdot1.09-1=11.18\%\)). Long-run Fisher effect: nominal rates reflect real rates plus expected inflation.` },
          { label: 'c', pts: 3, q: r`\(M_0=1000\), \(P_0=2\). Compute the inflation tax \(\pi\cdot M_0/P_0\).`, sol: r`Real balances \(=1000/2=500\). Inflation tax \(=0.09\cdot500=45\) (real units per year): the purchasing power money holders lose.` },
          { label: 'd', pts: 2, q: 'Define seigniorage; what could it look like in this example?', sol: r`Seigniorage is the real revenue the state (via the central bank) gets from issuing money: \(\Delta M/P=g_M\cdot M/P=0.12\cdot500=60\). It exceeds the inflation tax (45) by \(g_Y\cdot M/P=15\): part of the new money is absorbed by rising real money demand from 3% growth.` },
        ],
      },
      {
        n: 7, pts: 16, title: 'Labour market',
        parts: [
          { label: 'a', pts: 4, q: 'Bathtub model: the natural rate is 6.2% and each month 0.5% of employed workers lose their jobs. What job-finding rate makes this a steady state?', sol: r`\(u=\frac{s}{s+f}\Rightarrow f=\frac{s(1-u)}{u}=\frac{0.005\cdot0.938}{0.062}=0.0756\), about 7.6% of the unemployed find a job each month.` },
          { label: 'b', pts: 4, q: 'Describe the mechanism through which money illusion leads to wage cuts and through which it does not.', sol: ul(B.SHORT.find((x) => x.id === 'sa17').rubric) },
          { label: 'c', pts: 4, q: 'What does labour market hysteresis stand for, what can it lead to, and what is the empirics behind it?', sol: ul(B.SHORT.find((x) => x.id === 'sa18').rubric) },
          { label: 'd', pts: 4, q: 'What are the main roles of unemployment benefits? Name at least three with examples.', sol: ul(B.SHORT.find((x) => x.id === 'sa19').rubric) },
        ],
      },
    ],
  };

  /* ---------- generated mocks ---------- */
  const Q2 = [
    () => {
      const sym = pick(['a', 'b', 'φ']);
      return {
        title: 'Aggregate supply from sticky prices', intro: r`Flexible firms (share \(1-s\)) set \(p_1=P+${sym}(y-\bar y)\); sticky firms (share \(s\)) set \(p_2=P^e\).`,
        parts: [
          { label: 'a', pts: 5, q: 'Derive the aggregate supply curve.', sol: r`\(P=sP^e+(1-s)[P+${sym}(y-\bar y)]\Rightarrow P=P^e+\frac{(1-s)${sym}}{s}(y-\bar y)\Rightarrow y=\bar y+\frac{s}{(1-s)${sym}}(P-P^e)\).` },
          { label: 'b', pts: 2, q: 'What does the equation say?', sol: 'Output is above natural only when the price level is above the expected one; with correct expectations y = ȳ. Higher Pᵉ shifts AS up.' },
          { label: 'c', pts: 4, q: r`Comparative statics with respect to \(${sym}\) and \(s\); limiting cases.`, sol: r`Coefficient \(\frac{s}{(1-s)${sym}}\) falls in \(${sym}\) (steeper AS) and rises in \(s\) (flatter AS). \(s\to0\): vertical; \(s\to1\) or \(${sym}=0\): horizontal.` },
          { label: 'd', pts: 4, q: 'Intuition.', sol: 'More responsive desired prices: demand moves prices, not output. More sticky firms: the price level reacts little (flexible firms also care about relative prices), so output absorbs demand shocks.' },
        ],
      };
    },
    () => ({
      title: 'Aggregate supply from sticky wages', intro: r`Wages are set a period ahead, \(W_t=P^e_t\bar w\), and output is \(y_t=A-\beta W_t/P_t\), \(A,\beta>0\).`,
      parts: [
        { label: 'a', pts: 5, q: r`Solve for \(y_t\) as a function of \(P_t\) and \(P^e_t\); compute the real wage.`, sol: r`\(y_t=A-\beta\bar w\frac{P^e_t}{P_t}\); \(\frac{W_t}{P_t}=\bar w\frac{P^e_t}{P_t}\).` },
        { label: 'b', pts: 4, q: r`Sign \(\partial y_t/\partial P_t\) and \(\partial (W_t/P_t)/\partial P_t\) and interpret.`, sol: r`\(\partial y/\partial P=\beta\bar wP^e/P^2>0\), \(\partial(W/P)/\partial P=-\bar wP^e/P^2<0\). An unexpected rise in prices lowers the real wage, labour is cheaper, firms produce more: upward-sloping SRAS. If \(P=P^e\), output is \(A-\beta\bar w=\bar y\): LRAS vertical.` },
        { label: 'c', pts: 3, q: 'Why are nominal wages sticky? Give three reasons.', sol: 'Long-term contracts, efficiency wages, implicit contracts/fairness, money illusion, unions. Wages are typically adjusted once a year.' },
        { label: 'd', pts: 3, q: 'Why is downward wage rigidity a reason for a positive inflation target?', sol: 'If nominal wages cannot fall, real wage adjustment after a negative shock requires inflation; at zero inflation firms cut jobs instead of wages. Some inflation "greases the wheels" of the labour market.' },
      ],
    }),
    () => ({
      title: 'From aggregate supply to the Phillips curve', intro: r`AS: \(P_t=P^e_t+\frac1\alpha(Y_t-\bar Y)+\nu_t\); Okun: \(Y_t-\bar Y=-\gamma(u_t-u^n)\).`,
      parts: [
        { label: 'a', pts: 5, q: 'Derive the expectations-augmented Phillips curve.', sol: r`Subtract \(P_{t-1}\): \(\pi_t=\pi^e_t+\frac1\alpha(Y_t-\bar Y)+\nu_t\); use Okun: \(\pi_t=\pi^e_t-\beta(u_t-u^n)+\nu_t\), \(\beta=\gamma/\alpha\).` },
        { label: 'b', pts: 3, q: 'Name and explain the three sources of inflation in it.', sol: ul(B.SHORT.find((x) => x.id === 'sa35').rubric) },
        { label: 'c', pts: 3, q: 'How did the original Phillips curve differ, and what was the lesson of the 1970s?', sol: 'Original: wage growth vs unemployment level, no expectations, no supply shock. 1970s: rising expectations and oil shocks shifted the curve: the trade-off is only short-run.' },
        { label: 'd', pts: 4, q: 'Define the sacrifice ratio and explain how expectations affect the cost of disinflation.', sol: ul(B.SHORT.find((x) => x.id === 'sa37').rubric) },
      ],
    }),
  ];

  const COMPARE = {
    'sc-rnd-l': ['How does this differ from a permanent rise in the saving rate? Why?', 'Saving: level shift only, output does not drop on impact, growth returns to the old rate (diminishing returns to capital). R&D: slope shift, permanently faster growth because ideas are non-rival.'],
    'sc-rnd-s': ['How does this differ from moving more workers into R&D?', 'R&D: output drops on impact, then grows permanently faster (slope shift). Saving: no output drop, only a level shift.'],
    'sc-g-s': ['How would the paths differ if instead technology growth g rose permanently?', 'Higher s: temporary faster growth, then the old slope g on a higher parallel path. Higher g: permanently steeper paths, nothing jumps.'],
    'sc-g-down': ['How does this differ from a fall in the saving rate?', 'Lower s: level shift down, same growth g in the long run. Lower g: slope falls permanently; the gap to the old path widens every year.'],
    'sc-A': ['How does this differ from a rise in the saving rate?', 'Higher A: output, consumption and investment jump up at once. Higher s: output does not jump, consumption falls first. Both are level effects in the long run.'],
    'sc-K': ['How does this differ from a fall in the saving rate?', 'Destroyed capital: the steady state is unchanged, everything returns to the old level, growth is temporarily faster. Lower s: lower steady state, permanently lower output.'],
    'sc-n': ['How does this differ from a one-off increase in the size of the population?', 'One-off bigger L: k per worker drops, then returns to the same steady state (CRS). Faster growth n: permanently lower k*, y*, c* per worker because of capital dilution.'],
  };

  function genQ3() {
    const id = pick(Object.keys(COMPARE));
    const s = scen(id), cmp = COMPARE[id];
    return {
      title: s.title.replace(/ \(mock Q3\)/, ''), intro: s.setup,
      parts: [
        { label: 'a', pts: 6, q: 'Draw the dynamic paths of Y/L, C/L, I/L and K/L on log scales, baseline and after the shock.', sol: 'Dashed = baseline, solid = after the shock.', charts: growthCharts(s) },
        { label: 'b', pts: 3, q: 'Explain the intuition: immediate impact, transition, long run.', sol: s.explain },
        { label: 'c', pts: 3, q: cmp[0], sol: cmp[1] },
      ],
    };
  }

  function genQ4() {
    const g = window.Calc.gens.find((x) => x.id === 'ga').gen();
    return {
      title: 'Growth accounting', intro: r`\(Y=AK^{\alpha}L^{1-\alpha}\).`,
      parts: [
        { label: 'a', pts: 3, q: 'Derive the growth accounting equation and explain each term.', sol: OFFICIAL.questions[3].parts[0].sol },
        { label: 'b', pts: 2, q: g.q, sol: g.sol, calc: g.parts },
        { label: 'c', pts: 2, q: 'Why is TFP a residual and what else does it capture?', sol: ul(B.SHORT.find((x) => x.id === 'sa14').rubric) },
      ],
    };
  }

  function genQ5() {
    const kind = pick(['supply', 'demand', 'demand4']);
    const shock = kind === 'supply' ? { type: 'supply', size: pick([1, 2]), len: 1 } : { type: 'demand', size: 1, len: kind === 'demand4' ? 4 : 1 };
    const desc = kind === 'supply' ? r`a positive one-period supply shock \(\nu=${shock.size}\) pp` : kind === 'demand' ? 'unemployment 1 pp above its natural rate for one period (β = 0.5)' : 'unemployment 1 pp above its natural rate for four periods (β = 0.5)';
    const adId = kind === 'supply' ? 'sc-pc-ad-sup' : kind === 'demand' ? 'sc-pc-ad-dem' : 'sc-pc-ad-dem4';
    return {
      title: 'Phillips curve dynamics', intro: r`\(\pi_t=\pi^e_t-\beta(u_t-u^n)+\nu_t\), start at \(\pi=\pi^e=\pi^*=2\%\). Consider ${desc}.`,
      parts: [
        { label: 'a', pts: 7, q: r`Draw \(\pi\) and \(\pi^e\) under adaptive (\(\pi^e_t=\pi_{t-1}\)) and anchored (\(\pi^e_t-\pi^*=\psi(\pi_{t-1}-\pi^*)\), ψ = 0.5) expectations.`, sol: 'Simulated paths:', charts: pcCharts(shock) },
        { label: 'b', pts: 4, q: 'Explain both paths.', sol: ul([scen(adId).explain, kind === 'demand4' ? 'Anchored: inflation falls while unemployment is high, by progressively smaller amounts, then returns gradually to the 2% target.' : scen(adId.replace('-ad-', '-an-')) ? scen(adId.replace('-ad-', '-an-')).explain : '']) },
        { label: 'c', pts: 4, q: 'Explain the qualitative difference and what it implies for monetary policy.', sol: OFFICIAL.questions[4].parts[2].sol },
      ],
    };
  }

  function genQ6() {
    const g = window.Calc.gens.find((x) => x.id === 'money-full').gen();
    const e = pick([
      ['Why does money demand depend on the nominal rather than the real interest rate?', 'Bonds earn r in real terms, cash earns −πᵉ; the opportunity cost of holding cash is r + πᵉ = i.'],
      ['Who gains and who loses if actual inflation ends up above what was expected when loans were signed?', 'Debtors gain (they repay in cheaper money); creditors and receivers of fixed nominal incomes lose. The ex post real rate is below the ex ante one.'],
      ['Is the relation π = g_M − g_Y causal? Explain.', 'In growth rates the quantity equation is an identity. In the long run persistent money growth (e.g. monetary financing of deficits) goes with inflation, but in modern systems broad money is largely endogenous and central banks act through interest rates and expectations.'],
    ]);
    return {
      title: 'Money, inflation and seigniorage', intro: g.q,
      parts: [
        { label: 'a–d', pts: 8, q: 'Compute all four quantities.', sol: g.sol, calc: g.parts },
        { label: 'e', pts: 2, q: e[0], sol: e[1] },
      ],
    };
  }

  function genQ7() {
    const gid = pick(['bathtub-f', 'bathtub-u']);
    const g = window.Calc.gens.find((x) => x.id === gid).gen();
    const qs = shuffle(B.SHORT.filter((x) => x.topic === 'labour')).slice(0, 3);
    return {
      title: 'Labour market',
      parts: [{ label: 'a', pts: 4, q: g.q, sol: g.sol, calc: g.parts }].concat(qs.map((x, i) => ({ label: 'bcd'[i], pts: 4, q: x.q, sol: ul(x.rubric) }))),
    };
  }

  function genQ1() {
    const pool = shuffle(B.SHORT.filter((x) => !['labour'].includes(x.topic)));
    const chosen = [], topics = new Set();
    for (const x of pool) { if (topics.has(x.topic)) continue; topics.add(x.topic); chosen.push(x); if (chosen.length === 4) break; }
    const pts = [4, 3, 4, 4];
    return { title: 'Short questions', parts: chosen.map((x, i) => ({ label: 'abcd'[i], pts: pts[i], q: x.q, sol: ul(x.rubric) })) };
  }

  function generate(seedNo) {
    const qs = [genQ1(), pick(Q2)(), genQ3(), genQ4(), genQ5(), genQ6(), genQ7()];
    return {
      id: 'gen-' + seedNo, title: 'Practice mock #' + seedNo, minutes: 90,
      questions: qs.map((q, i) => ({ n: i + 1, pts: q.parts.reduce((s, p) => s + p.pts, 0), ...q })),
    };
  }

  window.EXAMS = { OFFICIAL, BLUEPRINT, generate };
})();
