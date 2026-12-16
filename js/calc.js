/* Calculation drills: every generator returns fresh numbers, the answers and a worked solution. */
(function () {
  const R = (a, b, step = 1) => { const n = Math.round((b - a) / step); return +(a + step * Math.floor(Math.random() * (n + 1))).toFixed(6); };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const f = (x, d = 2) => (+x.toFixed(d)).toString();
  const pct = (x, d = 2) => f(x, d) + '\\%';

  const G = [
    {
      id: 'qtm', topic: 'money', title: 'Quantity theory: long-run inflation',
      gen() {
        const gM = R(3, 15), gY = R(1, 4, 0.5), gV = pick([0, 0, 0, 1, -1]);
        const pi = gM + gV - gY;
        return {
          q: `Money grows at \\(g_M=${gM}\\%\\) a year, real GDP at \\(g_Y=${gY}\\%\\)${gV ? ` and velocity at \\(g_V=${gV}\\%\\)` : ' and velocity is constant'}. What is long-run inflation?`,
          parts: [{ label: 'π (%)', ans: pi }],
          sol: `Take growth rates of \\(MV=PY\\): \\[\\pi \\approx g_M+g_V-g_Y = ${gM}+${gV}-${gY} = ${f(pi)}\\%.\\] It is an identity: it tells you what must hold, not by itself what causes what.`,
        };
      },
    },
    {
      id: 'fisher', topic: 'money', title: 'Fisher equation',
      gen() {
        const kind = pick(['i', 'r', 'exact']);
        if (kind === 'i') {
          const r = R(0.5, 4, 0.5), pe = R(1, 8, 0.5);
          return { q: `A lender wants a real return of \\(${r}\\%\\) and expects inflation of \\(${pe}\\%\\). What nominal rate should they ask for (approximate Fisher equation)?`, parts: [{ label: 'i (%)', ans: r + pe }], sol: `\\[i\\approx r^e+\\pi^e=${r}+${pe}=${f(r + pe)}\\%\\]` };
        }
        if (kind === 'r') {
          const i = R(1, 6, 0.5), p = R(2, 10, 0.5);
          return { q: `A deposit pays \\(i=${i}\\%\\). Prices rise by \\(${p}\\%\\) over the year. What real (ex post) return did the saver earn?`, parts: [{ label: 'r (%)', ans: i - p }], sol: `\\[r^{ex\\,post}\\approx i-\\pi=${i}-${p}=${f(i - p)}\\%\\] ${i - p < 0 ? 'Negative: the saver ends with more korunas but can buy less with them.' : ''}` };
        }
        const i = R(20, 80, 5), p = R(15, 70, 5);
        const ex = 100 * ((1 + i / 100) / (1 + p / 100) - 1);
        return { q: `High inflation: \\(i=${i}\\%\\), \\(\\pi=${p}\\%\\). Compute the real rate with the approximation and exactly.`, parts: [{ label: 'approx r (%)', ans: i - p }, { label: 'exact r (%)', ans: ex }], sol: `Approximation: \\(r\\approx i-\\pi=${f(i - p)}\\%\\). Exact: \\[r=\\frac{1+i}{1+\\pi}-1=\\frac{${f(1 + i / 100)}}{${f(1 + p / 100)}}-1=${f(ex)}\\%\\] The gap is the dropped cross term \\(r\\pi\\); it only matters when inflation is high.` };
      },
    },
    {
      id: 'money-full', topic: 'money', title: 'Inflation, nominal rate, inflation tax, seigniorage (exam Q6 style)',
      gen() {
        const gM = R(6, 16), gY = R(1, 4), r = R(1, 3, 0.5), M = pick([800, 1000, 1200, 1500, 2000, 2400]), P = pick([1.25, 2, 2.5, 4]);
        const pi = gM - gY, i = r + pi, real = M / P, tax = (pi / 100) * real, sei = (gM / 100) * real;
        return {
          q: `Velocity is constant. \\(g_M=${gM}\\%\\), \\(g_Y=${gY}\\%\\), long-run real rate \\(r=${r}\\%\\), \\(M_0=${M}\\), \\(P_0=${P}\\). Compute (a) \\(\\pi\\), (b) \\(i\\), (c) the inflation tax \\(\\pi\\cdot M_0/P_0\\), (d) seigniorage \\(g_M\\cdot M_0/P_0\\).`,
          parts: [{ label: 'π (%)', ans: pi }, { label: 'i (%)', ans: i }, { label: 'inflation tax', ans: tax }, { label: 'seigniorage', ans: sei }],
          sol: `(a) \\(\\pi=g_M-g_Y=${gM}-${gY}=${pi}\\%\\).<br>(b) Fisher: \\(i=r+\\pi=${r}+${pi}=${f(i)}\\%\\).<br>(c) Real balances \\(M_0/P_0=${f(real)}\\), so inflation tax \\(=${pi / 100}\\times ${f(real)}=${f(tax)}\\) (in real units, per year).<br>(d) Seigniorage is the real revenue from issuing money: \\(\\Delta M/P = g_M\\cdot M_0/P_0=${gM / 100}\\times${f(real)}=${f(sei)}\\). It is larger than the inflation tax by \\(g_Y\\cdot M/P=${f(sei - tax)}\\): part of the new money is simply absorbed by growing real money demand, without raising prices.`,
        };
      },
    },
    {
      id: 'bathtub-u', topic: 'labour', title: 'Bathtub: natural rate from s and f',
      gen() {
        const s = R(0.2, 2, 0.1), fr = R(5, 30, 1);
        const u = (100 * s) / (s + fr);
        return { q: `Each month \\(s=${s}\\%\\) of the employed lose their job and \\(f=${fr}\\%\\) of the unemployed find one. Steady-state unemployment rate?`, parts: [{ label: 'u (%)', ans: u }], sol: `Steady state: flows in = flows out, \\(sE=fU\\). With \\(E=L-U\\): \\[\\frac{U}{L}=\\frac{s}{s+f}=\\frac{${s / 100}}{${s / 100}+${fr / 100}}=${f(u)}\\%\\]` };
      },
    },
    {
      id: 'bathtub-f', topic: 'labour', title: 'Bathtub: job-finding rate from u and s (exam Q7a style)',
      gen() {
        const u = R(3, 9, 0.1), s = R(0.2, 1, 0.1);
        const fr = (s * (100 - u)) / u;
        return { q: `The natural rate is \\(${u}\\%\\) and each month \\(${s}\\%\\) of employed workers lose their jobs. What monthly job-finding rate \\(f\\) is consistent with the bathtub steady state?`, parts: [{ label: 'f (%)', ans: fr }], sol: `From \\(u=\\frac{s}{s+f}\\): \\(u(s+f)=s\\Rightarrow f=\\frac{s(1-u)}{u}\\). \\[f=\\frac{${s / 100}\\,(1-${f(u / 100, 3)})}{${f(u / 100, 3)}}=${f(fr / 100, 4)}\\approx ${f(fr)}\\%\\text{ per month}\\]` };
      },
    },
    {
      id: 'hyst', topic: 'labour', title: 'Hysteresis: next period natural rate',
      gen() {
        const un = R(3, 6, 0.5), u = un + R(2, 5, 0.5), lam = pick([0.1, 0.2, 0.25, 0.3, 0.5]), next = un + R(0, 2, 0.5) + 1;
        const un1 = un + lam * (u - un);
        return { q: `\\(u^n_t=${un}\\%\\), a recession pushes \\(u_t=${u}\\%\\), hysteresis \\(\\lambda=${lam}\\). (a) Next period's natural rate? (b) If next period's actual rate is \\(${next}\\%\\), how much of it is cyclical?`, parts: [{ label: 'uⁿ next (%)', ans: un1 }, { label: 'cyclical (pp)', ans: next - un1 }], sol: `\\[u^n_{t+1}=u^n_t+\\lambda(u_t-u^n_t)=${un}+${lam}(${u}-${un})=${f(un1)}\\%\\] Cyclical part \\(=${next}-${f(un1)}=${f(next - un1)}\\) pp. With \\(\\lambda=0\\) it would be \\(${f(next - un)}\\) pp: hysteresis turns part of the cyclical unemployment into structural.` };
      },
    },
    {
      id: 'ga', topic: 'growth', title: 'Growth accounting: TFP residual (exam Q4 style)',
      gen() {
        const gY = R(1.5, 5, 0.5), gK = R(2, 6, 0.5), gL = R(0, 2, 0.5), a = pick([0.25, 0.3, 1 / 3, 0.35, 0.4]);
        const gA = gY - a * gK - (1 - a) * gL;
        return {
          q: `Output grows at \\(${gY}\\%\\), capital at \\(${gK}\\%\\), labour at \\(${gL}\\%\\), \\(\\alpha=${f(a, 3)}\\). Compute TFP growth, the contributions of capital and labour, and labour-augmenting technology growth \\(g_E\\).`,
          parts: [{ label: 'g_A (%)', ans: gA }, { label: 'capital contrib. (pp)', ans: a * gK }, { label: 'labour contrib. (pp)', ans: (1 - a) * gL }, { label: 'g_E (%)', ans: gA / (1 - a) }],
          sol: `\\[g_A=g_Y-\\alpha g_K-(1-\\alpha)g_L=${gY}-${f(a, 3)}\\cdot${gK}-${f(1 - a, 3)}\\cdot${gL}=${f(gA)}\\%\\] Capital contributes \\(${f(a * gK)}\\) pp, labour \\(${f((1 - a) * gL)}\\) pp, TFP \\(${f(gA)}\\) pp (they sum to \\(${gY}\\)). Since \\(A=E^{1-\\alpha}\\): \\(g_E=g_A/(1-\\alpha)=${f(gA / (1 - a))}\\%\\).`,
        };
      },
    },
    {
      id: 'solow-ss', topic: 'solow', title: 'Solow steady state and golden rule',
      gen() {
        const s = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), d = pick([0.05, 0.08, 0.1, 0.2]), a = pick([0.25, 1 / 3, 0.5]), n = pick([0, 0, 0.01, 0.02]);
        const bk = d + n, k = Math.pow(s / bk, 1 / (1 - a)), y = Math.pow(k, a), c = (1 - s) * y, i = s * y;
        const kgr = Math.pow(a / bk, 1 / (1 - a));
        return {
          q: `\\(y=k^{\\alpha}\\) with \\(\\alpha=${f(a, 3)}\\), \\(s=${s}\\), \\(\\delta=${d}\\)${n ? `, population growth \\(n=${n}\\)` : ', constant population'}. Find \\(k^*, y^*, c^*, i^*\\), the golden-rule capital \\(k_{GR}\\), and say if the country saves too much or too little.`,
          parts: [{ label: 'k*', ans: k }, { label: 'y*', ans: y }, { label: 'c*', ans: c }, { label: 'i*', ans: i }, { label: 'k_GR', ans: kgr }],
          sol: `Steady state: \\(sk^{\\alpha}=(\\delta+n)k\\Rightarrow k^*=\\left(\\frac{s}{\\delta+n}\\right)^{\\frac1{1-\\alpha}}=\\left(\\frac{${s}}{${f(bk, 3)}}\\right)^{${f(1 / (1 - a), 3)}}=${f(k, 3)}\\).<br>\\(y^*=(k^*)^{\\alpha}=${f(y, 3)}\\), \\(c^*=(1-s)y^*=${f(c, 3)}\\), \\(i^*=sy^*=${f(i, 3)}=(\\delta+n)k^*\\).<br>Golden rule: \\(f'(k)=\\delta+n\\Rightarrow \\alpha k^{\\alpha-1}=${f(bk, 3)}\\Rightarrow k_{GR}=\\left(\\frac{\\alpha}{\\delta+n}\\right)^{\\frac1{1-\\alpha}}=${f(kgr, 3)}\\), which needs \\(s_{GR}=\\alpha=${f(a, 3)}\\).<br>${s < a - 1e-9 ? `Here \\(s=${s}<\\alpha\\): too little saving, \\(k^*\\lt k_{GR}\\). Raising \\(s\\) lowers consumption now but raises it in the long run.` : s > a + 1e-9 ? `Here \\(s=${s}>\\alpha\\): too much saving (dynamically inefficient), \\(k^*>k_{GR}\\). Cutting \\(s\\) raises consumption now and forever.` : 'Here \\(s=\\alpha\\): exactly at the golden rule.'}`,
        };
      },
    },
    {
      id: 'solow-g', topic: 'solow', title: 'Solow with technology: per effective worker',
      gen() {
        const s = pick([0.16, 0.2, 0.25, 0.3]), d = pick([0.05, 0.1]), a = pick([1 / 3, 0.5]), n = pick([0, 0.01, 0.02]), g = pick([0.01, 0.02, 0.03, 0.04]);
        const bk = n + g + d, k = Math.pow(s / bk, 1 / (1 - a)), y = Math.pow(k, a);
        return {
          q: `\\(Y=K^{\\alpha}(EL)^{1-\\alpha}\\), \\(\\alpha=${f(a, 3)}\\), \\(s=${s}\\), \\(\\delta=${d}\\), \\(n=${n}\\), \\(g=${g}\\). Find \\(\\tilde k^*\\) and \\(\\tilde y^*\\) per effective worker and the BGP growth rates of \\(Y/L\\) and of \\(Y\\).`,
          parts: [{ label: 'k̃*', ans: k }, { label: 'ỹ*', ans: y }, { label: 'g of Y/L (%)', ans: 100 * g }, { label: 'g of Y (%)', ans: 100 * (n + g) }],
          sol: `\\(\\Delta\\tilde k=s\\tilde k^{\\alpha}-(n+g+\\delta)\\tilde k=0\\Rightarrow \\tilde k^*=\\left(\\frac{${s}}{${f(bk, 3)}}\\right)^{${f(1 / (1 - a), 3)}}=${f(k, 3)}\\), \\(\\tilde y^*=${f(y, 3)}\\).<br>On the balanced growth path per-effective-worker values are constant, so \\(Y/L\\) grows at \\(g=${100 * g}\\%\\) and \\(Y\\) at \\(n+g=${f(100 * (n + g))}\\%\\).`,
        };
      },
    },
    {
      id: 'factor', topic: 'production', title: 'Factor prices and income shares',
      gen() {
        const a = pick([1 / 3, 0.25, 0.5]), K = pick(a === 1 / 3 ? [8, 27, 64] : [16, 81, 16]), L = pick(a === 1 / 3 ? [8, 27, 1, 64] : [16, 81, 1]), A = pick([1, 2]);
        const Y = A * Math.pow(K, a) * Math.pow(L, 1 - a), r = (a * Y) / K, w = ((1 - a) * Y) / L;
        return {
          q: `\\(Y=AK^{\\alpha}L^{1-\\alpha}\\), \\(A=${A}\\), \\(\\alpha=${f(a, 3)}\\), \\(K=${K}\\), \\(L=${L}\\), \\(P=1\\). Find \\(Y\\), the rental rate \\(r\\) and wage \\(w\\), and check that \\(rK+wL=Y\\).`,
          parts: [{ label: 'Y', ans: Y }, { label: 'r', ans: r }, { label: 'w', ans: w }],
          sol: `\\(Y=${f(Y, 3)}\\). Competitive firms pay marginal products: \\(r=MPK=\\alpha Y/K=${f(r, 3)}\\), \\(w=MPL=(1-\\alpha)Y/L=${f(w, 3)}\\).<br>\\(rK=${f(r * K, 3)}=\\alpha Y\\), \\(wL=${f(w * L, 3)}=(1-\\alpha)Y\\); together \\(=Y\\), so zero economic profit (CRS + perfect competition). Shares equal \\(\\alpha\\) and \\(1-\\alpha\\) whatever \\(K\\) and \\(L\\) are.`,
        };
      },
    },
    {
      id: 'gdp', topic: 'accounts', title: 'Nominal and real GDP, deflator',
      gen() {
        const p1 = R(5, 20), q1 = R(50, 200, 10), p2 = R(5, 20), q2 = R(50, 200, 10);
        const P1 = p1 + R(-2, 4), Q1 = q1 + R(-20, 40, 10), P2 = p2 + R(-2, 4), Q2 = q2 + R(-20, 40, 10);
        const n0 = p1 * q1 + p2 * q2, n1 = P1 * Q1 + P2 * Q2, r1 = p1 * Q1 + p2 * Q2, defl = (100 * n1) / r1;
        return {
          q: `Two goods. Year 0: good A \\(p=${p1}, q=${q1}\\); good B \\(p=${p2}, q=${q2}\\). Year 1: A \\(p=${P1}, q=${Q1}\\); B \\(p=${P2}, q=${Q2}\\). Base year 0. Find nominal GDP in year 1, real GDP in year 1, real growth, and the year-1 deflator.`,
          parts: [{ label: 'nominal GDP₁', ans: n1 }, { label: 'real GDP₁', ans: r1 }, { label: 'real growth (%)', ans: 100 * (r1 / n0 - 1) }, { label: 'deflator₁', ans: defl }],
          sol: `Nominal \\(GDP_0=${n0}\\) (= real \\(GDP_0\\)). Nominal \\(GDP_1=${P1}\\cdot${Q1}+${P2}\\cdot${Q2}=${n1}\\). Real \\(GDP_1\\) at year-0 prices \\(=${p1}\\cdot${Q1}+${p2}\\cdot${Q2}=${r1}\\).<br>Real growth \\(=${r1}/${n0}-1=${f(100 * (r1 / n0 - 1))}\\%\\). Deflator \\(=100\\cdot ${n1}/${r1}=${f(defl)}\\) (a Paasche index: current quantities as weights).`,
        };
      },
    },
    {
      id: 'lf', topic: 'accounts', title: 'Labour force statistics',
      gen() {
        const pop = R(7000, 9500, 100), E = R(4500, 5500, 50), U = R(120, 400, 10);
        const LF = E + U;
        return { q: `Adult population \\(${pop}\\), employed \\(${E}\\), unemployed \\(${U}\\) (thousands). Compute the labour force, unemployment rate, participation rate and employment rate.`, parts: [{ label: 'LF', ans: LF }, { label: 'UR (%)', ans: (100 * U) / LF }, { label: 'LFPR (%)', ans: (100 * LF) / pop }, { label: 'ER (%)', ans: (100 * E) / pop }], sol: `\\(LF=E+U=${LF}\\). \\(UR=U/LF=${f((100 * U) / LF)}\\%\\). \\(LFPR=LF/\\text{pop}=${f((100 * LF) / pop)}\\%\\). \\(ER=E/\\text{pop}=${f((100 * E) / pop)}\\%\\). Note UR divides by the labour force, the other two by the adult population.` };
      },
    },
    {
      id: 'as', topic: 'as', title: 'AS slope from the sticky-price model',
      gen() {
        const s = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), a = pick([0.5, 1, 2]), gap = pick([1, 2, -1, 0.5]);
        const al = s / ((1 - s) * a);
        return { q: `Share of sticky-price firms \\(s=${s}\\), flexible firms set \\(p=P+a(y-\\bar y)\\) with \\(a=${a}\\). Find \\(\\alpha\\) in \\(y=\\bar y+\\alpha(P-P^e)\\) and the output gap when the price level is ${gap > 0 ? gap + ' above' : -gap + ' below'} what was expected.`, parts: [{ label: 'α', ans: al }, { label: 'y − ȳ', ans: al * gap }], sol: `\\(P=P^e+\\frac{(1-s)a}{s}(y-\\bar y)\\Rightarrow \\alpha=\\frac{s}{(1-s)a}=\\frac{${s}}{${f(1 - s)}\\cdot${a}}=${f(al, 3)}\\). Output gap \\(=\\alpha(P-P^e)=${f(al * gap, 3)}\\). More sticky firms (higher \\(s\\)) means a larger \\(\\alpha\\): a flatter AS and bigger output response.` };
      },
    },
    {
      id: 'pc-path', topic: 'pc', title: 'Phillips curve: compute the inflation path',
      gen() {
        const mode = pick(['adaptive', 'anchored']), pis = 2, beta = pick([0.5, 1]), psi = pick([0.5, 0.6, 0.8]);
        const kind = pick(['supply', 'demand']), size = pick([1, 2, 3]);
        const path = []; let prev = pis;
        for (let t = 1; t <= 3; t++) {
          const pie = mode === 'adaptive' ? prev : pis + psi * (prev - pis);
          const v = kind === 'supply' && t === 1 ? size : 0, gap = kind === 'demand' && t === 1 ? size : 0;
          const pi = pie - beta * gap + v; path.push(pi); prev = pi;
        }
        const shockTxt = kind === 'supply' ? `a one-period supply shock \\(\\nu_1=${size}\\) pp` : `unemployment ${size} pp above \\(u^n\\) in period 1 only`;
        const expTxt = mode === 'adaptive' ? '\\(\\pi^e_t=\\pi_{t-1}\\)' : `\\(\\pi^e_t-\\pi^*=\\psi(\\pi_{t-1}-\\pi^*)\\), \\(\\psi=${psi}\\)`;
        return {
          q: `\\(\\pi_t=\\pi^e_t-\\beta(u_t-u^n)+\\nu_t\\), \\(\\beta=${beta}\\), start at \\(\\pi_0=\\pi^*=2\\%\\). Expectations: ${expTxt}. In period 1 there is ${shockTxt}. Compute \\(\\pi_1,\\pi_2,\\pi_3\\).`,
          parts: path.map((v, i) => ({ label: `π${i + 1} (%)`, ans: v })),
          sol: `Period 1: \\(\\pi^e_1=2\\), so \\(\\pi_1=${f(path[0], 3)}\\). Afterwards the shock is gone and only expectations move inflation: \\(\\pi_2=\\pi^e_2=${f(path[1], 3)}\\), \\(\\pi_3=${f(path[2], 3)}\\).<br>${mode === 'adaptive' ? 'Adaptive: inflation stays at the new level for ever (unit root). A temporary shock has a permanent effect.' : 'Anchored: each period the gap to the target shrinks by the factor ψ, so inflation returns to 2%. A temporary shock has a temporary effect.'}`,
        };
      },
    },
    {
      id: 'eff', topic: 'labour', title: 'Efficiency wages: unit labour cost',
      gen() {
        const w1 = pick([180, 200, 250]), q1 = pick([8, 10, 12]), w2 = w1 + pick([20, 30, 50]), q2 = q1 + pick([1, 2, 3]);
        return { q: `Standard wage ${w1} CZK/h gives ${q1} units/h. A higher wage ${w2} CZK/h gives ${q2} units/h. Unit labour cost under each? What output per hour at ${w2} CZK would equalise unit costs?`, parts: [{ label: 'ULC standard', ans: w1 / q1 }, { label: 'ULC high', ans: w2 / q2 }, { label: 'break-even output', ans: (w2 * q1) / w1 }], sol: `ULC = wage / output per hour: \\(${w1}/${q1}=${f(w1 / q1)}\\) vs \\(${w2}/${q2}=${f(w2 / q2)}\\). Break-even: \\(${w2}/q=${f(w1 / q1)}\\Rightarrow q=${f((w2 * q1) / w1)}\\). If effort rises enough with pay, the firm rationally pays above the market-clearing wage and will not hire a cheaper outsider, which leaves involuntary unemployment.` };
      },
    },
    {
      id: 'rule70', topic: 'accounts', title: 'Doubling time',
      gen() {
        const g = pick([1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 7]);
        return { q: `Real GDP grows at \\(${g}\\%\\) a year. How many years until it doubles (exact)?`, parts: [{ label: 'years', ans: Math.log(2) / Math.log(1 + g / 100) }], sol: `\\((1+g)^t=2\\Rightarrow t=\\frac{\\ln 2}{\\ln(1+g)}=${f(Math.log(2) / Math.log(1 + g / 100))}\\) years. Rule of 70: \\(70/${g}\\approx${f(70 / g, 1)}\\).` };
      },
    },
  ];

  function check(input, ans) {
    const v = parseFloat(String(input).replace(',', '.').replace('%', ''));
    if (!isFinite(v)) return false;
    const tol = Math.max(0.011, Math.abs(ans) * 0.01);
    return Math.abs(v - ans) <= tol;
  }

  window.Calc = { gens: G, check };
})();
