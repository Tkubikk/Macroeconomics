/* Topic notes: condensed from the JEB114 lectures and seminars (WS 2026). */
(function () {
  const r = String.raw;
  window.TOPICS = [
    {
      id: 'accounts', title: 'National accounts, prices and jobs', short: 'GDP three ways, imputation, real vs nominal, CPI vs deflator, labour statistics', pts: 8,
      lectures: 'Lectures 1–2 · Seminars 1–2',
      html: r`
<h3>GDP</h3>
<p><b>GDP</b> = market value of all <b>final</b> goods and services produced <b>within</b> an economy in a given period. It is a <b>flow</b> (per period); capital or the number of unemployed are <b>stocks</b> (at a moment).</p>
<p>Three equivalent approaches:</p>
<ul>
<li><b>Production</b>: sum of value added, \(VA=\text{sales}-\text{intermediate inputs}\) (+ taxes less subsidies on products). Wheat 5 → flour 6 → baguette 7: GDP = 5+1+1 = 7, not 18.</li>
<li><b>Expenditure</b>: \(Y=C+I+G+NX\). I = business fixed + residential + <b>change in inventories</b> (unsold output counts in the year it is produced).</li>
<li><b>Income</b>: compensation of employees + gross operating surplus + gross mixed income + taxes less subsidies on production and imports.</li>
</ul>
<h3>What counts and what does not</h3>
<ul>
<li><b>Imputation</b>: when there is no market price, statisticians impute one. Owner-occupied housing gets an <b>imputed rent</b>. <b>Government services</b> (police, army, firefighters) are valued <b>at cost of production</b>: wages + intermediate inputs + depreciation. This is exam Q1d.</li>
<li>Excluded: used goods (but dealer margins count), purely financial transfers, home production (except owner-occupied housing). Illegal activity: some countries estimate parts of it.</li>
<li><b>G excludes transfers</b> (pensions, benefits, subsidies): no good or service is produced in exchange. Transfers and taxes affect GDP only <b>indirectly</b>, through disposable income → consumption (exam Q1a).</li>
<li>Imports are subtracted because C, I, G include foreign goods. Frontloaded imports raise M and inventories (I) by the same amount: no effect on GDP, if measured correctly.</li>
</ul>
<h3>Income measures</h3>
<p>\(GNP=GDP+\) factor payments from abroad − factor payments to abroad. \(NNP=GNP-\) depreciation. Personal income adds transfers and subtracts retained profits, social contributions, etc. <b>Disposable income</b> = personal income − personal taxes, i.e. \(Y_d=Y-T+TR=Y-\text{net taxes}\).</p>
<p>Budget: \(T>G\) surplus (public saving \(>0\)), \(T\lt G\) deficit.</p>
<h3>Prices</h3>
<p>\(\text{GDP deflator}=\frac{\text{nominal GDP}}{\text{real GDP}}\times100\): a <b>Paasche</b> index (current quantities as weights), domestic production only.</p>
<p><b>CPI</b>: a <b>Laspeyres</b> index, fixed basket of a typical household (base-period weights), includes imports. Czech weights: housing ≈27%, food ≈17%, transport ≈10%. CPI tends to <b>overstate</b> inflation (substitution, quality, new goods).</p>
<p>Chain-weighted real GDP uses prices of both years, avoiding an outdated base year (computers vs haircuts).</p>
<p>International comparisons: market exchange rates vs <b>PPP</b> (prices of the same basket). For living standards use real GDP per capita at PPP.</p>
<h3>Labour statistics</h3>
<p>\(LF=E+U\), \(UR=U/LF\), \(LFPR=LF/\text{adult pop.}\), \(ER=E/\text{adult pop.}\). Misery index = inflation + unemployment.</p>`,
      traps: ['Transfers are not in G.', 'Value-added: subtract intermediate inputs, do not double count.', 'Selling a used car adds nothing except the dealer margin.', 'UR is over the labour force, not the population.'],
    },
    {
      id: 'production', title: 'Production and factor prices', short: 'Cobb-Douglas properties, MPK and MPL, factor shares, zero profit', pts: 0,
      lectures: 'Growth lecture 1 · Seminar 3',
      html: r`
<p>\(Y=AF(K,L)\), typically Cobb-Douglas \(Y=AK^{\alpha}L^{1-\alpha}\), \(0<\alpha<1\).</p>
<h3>Four neoclassical assumptions</h3>
<ol>
<li><b>Constant returns to scale</b>: \(F(zK,zL)=zF(K,L)\). Cobb-Douglas: \(A(zK)^{\alpha}(zL)^{1-\alpha}=z^{\alpha}z^{1-\alpha}AK^{\alpha}L^{1-\alpha}\).</li>
<li><b>Diminishing marginal returns</b>: \(F_K>0\), \(F_{KK}<0\): \(MPK=\alpha AK^{\alpha-1}L^{1-\alpha}\), \(\partial MPK/\partial K=\alpha(\alpha-1)AK^{\alpha-2}L^{1-\alpha}<0\). Same for L.</li>
<li><b>Inada conditions</b>: \(MPK\to\infty\) as \(K\to0\), \(MPK\to0\) as \(K\to\infty\). They guarantee a positive steady state exists.</li>
<li><b>Essentiality</b>: \(F(K,0)=F(0,L)=0\).</li>
</ol>
<p>Linear \(A(K+L)\) has CRS but constant MP (no diminishing returns, Inada and essentiality fail). Leontief \(\min(K/b,L/a)\) has CRS but no substitution.</p>
<h3>Factor prices</h3>
<p>Competitive firm: \(\max\ P F(K,L)-wL-rK\). FOCs: \(P\cdot MPL=w\), \(P\cdot MPK=r\). With \(P=1\): \(r=\alpha Y/K\), \(w=(1-\alpha)Y/L\).</p>
<p>Payments: \(rK=\alpha Y\), \(wL=(1-\alpha)Y\). <b>Shares are constant</b> (do not depend on K, L) and sum to Y: <b>zero economic profit</b>. Both follow from CRS + perfect competition. Data: capital share ≈ 1/3.</p>
<p>More capital (L fixed) → MPK falls → r falls; MPL rises → w rises. Shares stay the same.</p>`,
      traps: ['Real rental rate in the Solow setting: MPK = r + δ.', 'Returns to scale: in K^α L^β, CRS iff α+β=1.'],
    },
    {
      id: 'solow', title: 'Solow model', short: 'Fundamental equation, steady state, golden rule, convergence, shocks, population growth', pts: 3,
      lectures: 'Growth lectures 2–3 · Seminars 4–5',
      html: r`
<p>Closed economy, \(S=I=sY\), constant \(s,\delta,\alpha\). Per worker: \(y=f(k)=Ak^{\alpha}\), \(c=(1-s)y\), \(i=sy\).</p>
<h3>Fundamental equation</h3>
<p>\[\Delta k_{t+1}=sf(k_t)-(\delta+n)k_t\]</p>
<p>\((\delta+n)k\) is <b>break-even investment</b>: replace worn-out capital and equip new workers (capital dilution). Without population growth \(n=0\).</p>
<h3>Steady state</h3>
<p>\(sf(k^*)=(\delta+n)k^*\). Cobb-Douglas: \[k^*=\left(\frac{sA}{\delta+n}\right)^{\frac{1}{1-\alpha}},\quad y^*=A^{\frac1{1-\alpha}}\left(\frac{s}{\delta+n}\right)^{\frac{\alpha}{1-\alpha}},\quad c^*=(1-s)y^*.\]</p>
<p>Exists and is stable thanks to diminishing returns and Inada (k=0 is a second, unstable steady state). Below \(k^*\): investment > break-even, k rises, faster the further away. <b>In the steady state per-worker growth is zero</b>: capital accumulation cannot sustain growth.</p>
<h3>Comparative statics</h3>
<p>\(s\uparrow\) or \(A\uparrow\) → higher \(k^*,y^*\). \(\delta\uparrow\) or \(n\uparrow\) → lower \(k^*,y^*\). Bigger population: bigger economy, same living standard (CRS). Faster population growth: lower living standard.</p>
<h3>Golden rule</h3>
<p>The saving rate that <b>maximises steady-state consumption per worker</b>. \(\max_k f(k)-(\delta+n)k\Rightarrow f'(k_{GR})=\delta+n\) (MPK equals break-even slope). For Cobb-Douglas \(s_{GR}=\alpha\).</p>
<p>Below GR (\(s<\alpha\)): raising s costs consumption now, raises it later (trade-off between generations). Above GR (dynamically inefficient): cutting s raises consumption immediately <b>and</b> in the long run.</p>
<h3>Dynamics (draw them!)</h3>
<ul>
<li><b>s up</b>: k and y do not jump; i jumps up, c jumps down; then k, y, i, c rise gradually to the new SS. c ends higher only if below GR.</li>
<li><b>A up</b>: y jumps up (c and i too), then k rises gradually, raising y further. Long-run effect is bigger than the impact effect.</li>
<li><b>Capital destroyed</b> (war, disaster): y, c, i drop, then recover to the <b>same</b> SS (faster growth during recovery).</li>
<li><b>Half the population disappears</b>: k per worker jumps up, y per worker up, then k falls back to the same SS. Economy is smaller, people only temporarily richer.</li>
</ul>
<h3>Convergence</h3>
<p>Solow predicts <b>conditional</b> convergence: countries with the same s, n, δ, A converge to the same SS; poorer ones grow faster. Unconditional convergence is rejected by data; conditional is supported (strongly within countries).</p>`,
      traps: ['Capital is a state variable: it never jumps after a parameter change (only after a direct destruction).', 'The golden rule maximises consumption, not output.', 'Saving rate up gives a level effect, not a growth effect.'],
    },
    {
      id: 'tech', title: 'Technology, endogenous growth, growth accounting', short: 'BGP, AK model, R&D model (level vs slope shifts), growth accounting and TFP', pts: 19,
      lectures: 'Growth lectures 4–5 · Seminars 6–7',
      html: r`
<h3>Exogenous technology</h3>
<p>Labour-augmenting (Harrod-neutral) \(Y=F(K,EL)\), \(E_{t+1}=(1+g)E_t\). Per effective worker \(\tilde k=K/(EL)\): \[\Delta\tilde k=s f(\tilde k)-(n+g+\delta)\tilde k.\]</p>
<p><b>Balanced growth path</b>: \(\tilde k,\tilde y\) constant; \(K/L, Y/L, C/L\) and the real wage grow at \(g\); \(K, Y\) at \(n+g\); \(K/Y\) and the rental rate constant. Only technology raises living standards for ever: it needs no output for itself and does not depreciate.</p>
<p>On a log scale a constant growth rate is a straight line. A saving shock = <b>parallel (level) shift</b>; a change in g = <b>change of slope</b>.</p>
<h3>AK model</h3>
<p>\(y=Ak\): constant MPK (broad capital incl. human capital, learning by doing). \(g_y=sA-\delta\): saving permanently changes growth. No steady state, constant growth.</p>
<h3>R&D model (exam Q3)</h3>
<p>\[Y_t=A_tK_t^{\alpha}L_{y,t}^{1-\alpha},\quad \Delta K=sY-\delta K,\quad \Delta A_{t+1}=zA_tL_{a,t},\quad L_a=\ell L,\ L_y=(1-\ell)L.\]</p>
<p>\(g_A=z\ell L\). BGP: \(g_{Y/L}=\frac{g_A}{1-\alpha}=\frac{z\ell L}{1-\alpha}\). Ideas are <b>non-rival</b>: technology has no diminishing returns and no depreciation, a bigger stock makes researchers more productive. Production is CRS in K and L, IRS in K, L and A.</p>
<p><b>Permanent rise in ℓ at t₀</b>:</p>
<ul>
<li>Impact: fewer production workers → \(Y/L\), \(C/L=(1-s)Y/L\), \(I/L=sY/L\) <b>jump down</b>. \(K/L\) does not jump.</li>
<li>Transition: technology grows faster from t₀ on, so Y/L, C/L, I/L grow faster than before; they cross the old path after some years. K/L first grows a little more slowly (less output to save), then accelerates.</li>
<li>Long run: all four grow at the new, higher rate \(z\ell' L/(1-\alpha)\): a <b>slope shift</b>, permanently above the old path.</li>
</ul>
<p>Versus <b>higher s</b>: Y does not drop on impact, C drops, temporary faster growth, then back to the old slope: only a <b>level shift</b>, because capital has diminishing returns.</p>
<p>Too little private R&D: knowledge spillovers (positive) usually dominate creative destruction (negative); patents trade incentives against diffusion.</p>
<h3>Growth accounting (exam Q4)</h3>
<p>From \(Y=AK^{\alpha}L^{1-\alpha}\): take logs \(\ln Y=\ln A+\alpha\ln K+(1-\alpha)\ln L\), differentiate with respect to time: \[g_Y=g_A+\alpha g_K+(1-\alpha)g_L.\]</p>
<p>Output growth = TFP growth + capital's share × capital growth + labour's share × labour growth. \(\alpha\) is capital's income share (≈ 0.3).</p>
<p><b>Solow residual</b>: \(g_A=g_Y-\alpha g_K-(1-\alpha)g_L\). Residual because A is not observed. It also captures measurement error, changes in utilisation (overtime, idle machines), omitted inputs (human capital, land, energy), reallocation, institutions.</p>
<p>Labour-augmenting: \(g_E=g_A/(1-\alpha)\). Dual approach (factor prices): \(g_A=\alpha g_r+(1-\alpha)g_w\).</p>
<p>Evidence: US growth from all three; Euro area lower mainly due to TFP; China moved from TFP-driven to capital-driven growth.</p>
<h3>Why are some countries rich?</h3>
<p>Capital differences alone cannot explain gaps: TFP differences matter most. Leading explanation: <b>institutions</b> (Acemoglu & Robinson): inclusive vs extractive; persistent because beneficiaries resist reform.</p>`,
      traps: ['On a log axis, constant growth is a straight line: draw level shifts as parallel lines and growth changes as kinks.', 'In the R&D model output falls on impact; with a saving shock it does not (consumption falls).', 'TFP is a residual, not a direct measure of technology.'],
    },
    {
      id: 'labour', title: 'Labour market', short: 'Types of unemployment, bathtub model, rigidities, efficiency wages, hysteresis, policies', pts: 16,
      lectures: 'Lecture 8 · Seminar 8',
      html: r`
<h3>Types</h3>
<p><b>Frictional</b> (search and matching), <b>structural</b> (wage rigidities, mismatch, sectoral shifts), <b>cyclical</b> (deviation over the business cycle). Natural rate = frictional + structural: the average rate around which the economy fluctuates. NAIRU is a related concept.</p>
<h3>Bathtub model</h3>
<p>\(\Delta U_{t+1}=\bar sE_t-\bar fU_t\), \(E+U=\bar L\). Steady state \(sE=fU\): \[u^n=\frac{U}{L}=\frac{s}{s+f},\qquad f=\frac{s(1-u)}{u}.\]</p>
<p>CZ example: \(s=0.4\%\), \(f=7\%\) → \(u=5.4\%\). Policy lowers \(u^n\) only by lowering s or raising f.</p>
<h3>Search and matching</h3>
<p>Reservation wage: lowest wage accepted today, where accepting = continuing to search. Benefits raise it (by less than one-for-one). Matching \(M=A\sqrt{UV}\), tightness \(\theta=V/U\); Beveridge curve (U on x, V on y) shifts out when matching efficiency A falls.</p>
<h3>Why wages do not clear the market</h3>
<ul>
<li><b>Minimum wage</b> (young, unskilled).</li>
<li><b>Unions</b> and collective bargaining (insider–outsider).</li>
<li><b>Efficiency wages</b>: effort cannot be monitored; paying above the outside option discourages shirking, raises productivity and retention. Firms rationally refuse cheaper outsiders → involuntary unemployment. Wage setting \(W/P=F(u,z)\), price setting \(W/P=1/(1+m)\).</li>
<li><b>Money illusion</b>: people think in nominal terms. A nominal wage cut is seen as unfair and resisted; the <b>same real cut via inflation</b> (frozen nominal wage, rising prices) is accepted. With positive inflation firms can cut real wages quietly; with near-zero inflation or deflation downward nominal rigidity binds, so firms lay workers off instead. One argument for a ~2% target ("greasing the wheels").</li>
<li><b>Implicit contracts</b>: firms cut hiring rather than wages.</li>
</ul>
<h3>Hysteresis</h3>
<p>Temporary high unemployment raises the natural rate permanently: \(u^n_{t+1}=u^n_t+\lambda(u_t-u^n_t)\). Channels: skill loss, lower search intensity, employer stigma against long-term unemployed, lost networks, health. Also \(f(d)=f_0e^{-\gamma d}\) falls with duration → higher \(u^n\). It leads to permanent scars from recessions, slower recoveries and lower potential output.</p>
<p><b>Evidence</b>: Ball & Onken (2022), 29 OECD countries incl. CZ, 2001–2019: a 1 pp unemployment gap lasting a year raises the natural rate by ≈ 0.16 pp in the long run. Di Bella, Grigoli & Ramírez (2018): strong hysteresis; institutions and active policies affect persistence. Caveat: \(u^n\) is unobservable.</p>
<h3>Policies</h3>
<p><b>Active</b>: labour offices (matching information), training (skills for growing sectors), hiring subsidies. <b>Passive</b>: unemployment benefits, redundancy payments, income assistance.</p>
<p><b>Roles of unemployment benefits</b>: (1) insurance and consumption smoothing for the jobless; (2) time to search → better matches, higher productivity and wages; (3) automatic stabiliser supporting demand in recessions; (4) social and psychological: less poverty and stress, political legitimacy. Cost: higher reservation wage and lower f → higher \(u^n\). Lump-sum severance keeps the insurance without discouraging search.</p>`,
      traps: ['u = s/(s+f): the rates are monthly flows, not stocks.', 'Hysteresis is about the natural rate changing, not just a slow recovery.'],
    },
    {
      id: 'money', title: 'Money and inflation', short: 'Functions of money, money demand, QTM, Fisher, seigniorage, costs of inflation', pts: 14,
      lectures: 'Lecture 9 · Seminar 9',
      html: r`
<h3>Money</h3>
<p>Functions: <b>medium of exchange</b>, <b>unit of account</b>, <b>store of value</b>. Commodity money vs fiat money (accepted by decree and because others accept it: credibility). Aggregates: M1 = currency + overnight deposits; M2 adds deposits up to 2 years' maturity; M3 adds repos, money-market funds, short debt.</p>
<p><b>Banks create money</b>: a new loan creates a deposit; repayment destroys it. Broad money is largely endogenous. Central banks steer short-term interest rates (reserve rate, facilities, repo operations; QE/QT, forward guidance, FX interventions).</p>
<h3>Money demand (exam Q1c)</h3>
<p>\[\left(\frac{M}{P}\right)^d=L(i,Y),\quad L_i<0,\ L_Y>0.\]</p>
<p><b>Real</b> money balances = the purchasing power people want to hold as money; they care about what money buys. Rises with income (more transactions). Falls with \(i\): the <b>opportunity cost</b> of holding money. Bonds earn \(r\) in real terms, cash earns \(-\pi^e\); the gap is \(r-(-\pi^e)=r+\pi^e=i\). Motives: transactions, precautionary, speculative (Keynes), portfolio (Tobin).</p>
<h3>Quantity theory</h3>
<p>\(MV=PY\). Growth rates: \(\pi\approx g_M+g_V-g_Y\). An identity; QTM is the special case \(L=kY\), \(V=1/k\) constant. Velocity was unstable in the 1980s, so CBs dropped money targeting.</p>
<h3>Fisher</h3>
<p>\((1+i)=(1+r)(1+\pi)\), so \(i\approx r+\pi\). Ex ante \(r^e=i-\pi^e\), ex post \(r=i-\pi\). <b>Fisher effect</b>: +1 pp expected inflation → +1 pp nominal rate (holds over long periods, not in the short run, e.g. negative real rates in the 1970s, high real rates in the Volcker disinflation).</p>
<h3>Seigniorage and the inflation tax</h3>
<p>Seigniorage = real revenue from issuing money: \(\Delta M/P=g_M\cdot M/P\). Inflation tax = loss of purchasing power of money holders: \(\pi\cdot M/P\). With real growth, seigniorage > inflation tax: part of new money meets rising real money demand. Monetary financing of deficits → persistent inflation, in extremes hyperinflation.</p>
<h3>Neutrality and costs</h3>
<p>Long run: money affects nominal variables only (classical dichotomy). Short run: real effects because prices and wages are sticky.</p>
<p><b>Expected inflation</b>: shoe-leather costs, menu costs, tax distortions (capital gains, bracket creep), inconvenience. <b>Unexpected</b>: redistribution (\(\pi>\pi^e\): debtors win, creditors lose), hurts fixed pensions, uncertainty. Why target ≈2% and not 0: grease downward-rigid wages, CPI overstates inflation, deflation risk. Hyperinflation: all costs explode, prices lose signalling power, dollarisation.</p>`,
      traps: ['Money demand depends on the NOMINAL rate.', 'Inflation tax uses π, seigniorage uses g_M.', 'Fisher approximation fails when inflation is high.'],
    },
    {
      id: 'as', title: 'Aggregate supply', short: 'Sticky prices (derive it), sticky wages, imperfect information, slope and shifts', pts: 15,
      lectures: 'Lecture 10 · Seminar 11',
      html: r`
<p>Short run: some prices/wages sticky, output can deviate from natural, money has real effects. Long run: all flexible, output at potential, LRAS vertical.</p>
<h3>Sticky-price model (exam Q2)</h3>
<p>Desired price \(p=P+a(y-\bar y)\): costs move with the price level; strong demand lets firms charge more.</p>
<ul>
<li>Flexible firms (share \(1-s\)): \(p_1=P+a(y-\bar y)\).</li>
<li>Sticky firms (share \(s\)) set prices in advance on expectations: \(p_2=P^e\) (assuming expected output at natural).</li>
</ul>
<p>\[P=sP^e+(1-s)[P+a(y-\bar y)]\ \Rightarrow\ sP=sP^e+(1-s)a(y-\bar y)\]
\[P=P^e+\frac{(1-s)a}{s}(y-\bar y)\quad\Longleftrightarrow\quad y=\bar y+\alpha(P-P^e),\ \ \alpha=\frac{s}{(1-s)a}.\]</p>
<p><b>Meaning</b>: output exceeds its natural level only when the price level is above what was expected. If \(P=P^e\), \(y=\bar y\). It is an association, not causation.</p>
<p><b>Comparative statics</b> (slope in (y, P) space is \(\frac{(1-s)a}{s}\)):</p>
<ul>
<li>\(s\uparrow\) (more sticky firms) → \(\alpha\uparrow\), AS <b>flatter</b>: a price surprise moves output more. \(s\to1\): horizontal (Keynesian). \(s\to0\): vertical (classical).</li>
<li>\(a\uparrow\) (prices react more to demand) → \(\alpha\downarrow\), AS <b>steeper</b>: demand shows up in prices rather than output. \(a=0\): horizontal.</li>
</ul>
<p>Intuition: sticky firms cannot raise prices; flexible firms know it and react less (relative prices), so the price level responds less and output more. Staggered price setting makes adjustment take long.</p>
<h3>Sticky wages</h3>
<p>\(W=P^e\bar w\). If \(P>P^e\), real wage \(W/P\) falls → labour cheaper → firms hire and produce more. Downward rigidity is more convincing (firms lay off rather than cut wages) and is the main argument for a positive inflation target. Data: wages adjusted about once a year; prices change faster than wages (2020s).</p>
<h3>Imperfect information</h3>
<p>Producers see their own price but not the price level; they partly mistake a general price rise for a relative price rise and supply more: \(y=\bar y+\alpha(p-p^e)\). Noisier signals (higher variance of prices) → steeper AS.</p>
<h3>Five facts on price stickiness</h3>
<p>About 1/10 of prices change each month (≈10 months). Large differences across goods (fuel daily, services rarely). More frequent changes when inflation is high. Seasonal, many in January. Many annual updates.</p>
<h3>Shifts vs movements</h3>
<p><b>Shifts</b> of AS: \(P^e\), natural output (technology, disasters, capital destruction), cost shocks (oil, supply chains, minimum wage). <b>Movements along</b> AS: demand changes (fiscal stimulus, confidence) moving y and P together.</p>
<p>Slope empirics: high and volatile inflation countries have steeper AS.</p>`,
      traps: ['Do not divide by s too early: collect P terms first.', 'α in the mock exam is the price-setting parameter: then the AS coefficient is s/((1−s)α).', 'More stickiness means flatter, not steeper, AS.'],
    },
    {
      id: 'pc', title: 'Phillips curve', short: 'From AS to PC, adaptive vs anchored vs rational expectations, sacrifice ratio, history', pts: 15,
      lectures: 'Lecture 11 · Seminar 12',
      html: r`
<h3>From AS to Phillips curve</h3>
<p>Write AS as \(P_t=P^e_t+\frac1\alpha(Y_t-\bar Y)+\nu_t\). Subtract \(P_{t-1}\): \(\pi_t=\pi^e_t+\frac1\alpha(Y_t-\bar Y)+\nu_t\). Okun's law \(Y-\bar Y=-\beta'(u-u^n)\) gives the expectations-augmented Phillips curve: \[\pi_t=\pi^e_t-\beta(u_t-u^n)+\nu_t.\]</p>
<p>Three drivers of inflation: <b>expectations</b>, <b>demand pull</b> (unemployment gap), <b>cost push</b> / supply shocks \(\nu\). SRAS and the PC are the same thing.</p>
<h3>Expectations</h3>
<ul>
<li><b>Adaptive</b> \(\pi^e_t=\pi_{t-1}\): \(\pi_t-\pi_{t-1}=-\beta(u-u^n)+\nu\). Inflation has full inertia. A one-off supply shock or a one-off demand shock <b>permanently</b> changes inflation; the PC shifts. Bringing it back needs a period of high unemployment.</li>
<li><b>Rational</b> (model-consistent): if the CB credibly announces a target, \(\pi^e=\pi^*\) and disinflation can be <b>costless</b>.</li>
<li><b>Anchored</b> \(\pi^e_t-\pi^*=\psi(\pi_{t-1}-\pi^*)\), \(0<\psi<1\): some inertia, but inflation returns to target after a shock. Smaller ψ = quicker, cheaper disinflation.</li>
</ul>
<h3>One-period supply shock \(\nu_1>0\) (exam Q5)</h3>
<p>Start at \(\pi=\pi^e=\pi^*\), \(u=u^n\) throughout.</p>
<ul>
<li>Shock period: \(\pi_1=\pi^*+\nu\); expectations were formed before, so \(\pi^e_1=\pi^*\).</li>
<li>Adaptive: \(\pi^e_2=\pi_1\), and with no new shock \(\pi_2=\pi^e_2=\pi_1\): inflation stays up <b>for ever</b>, expected inflation follows one period later.</li>
<li>Anchored: \(\pi^e_2=\pi^*+\psi\nu\), \(\pi_2=\pi^e_2\), then \(\pi^*+\psi^2\nu\), … geometric return to target.</li>
<li>Why different: adaptive agents extrapolate the past, nothing pulls them back (unit root). Anchored agents trust the target, the credible CB pulls expectations and therefore inflation back. Persistence is governed by ψ.</li>
</ul>
<h3>Disinflation</h3>
<p><b>Sacrifice ratio</b> = output lost (% of GDP) per 1 pp lower inflation. High under adaptive expectations; low if policy is credible.</p>
<h3>History</h3>
<p>1960s: stable trade-off. 1970s: rising expectations + oil shocks shifted the PC out (stagflation): the trade-off is short-run only. Early 1980s Volcker: disinflation cheaper than feared once expectations moved. 2010s: missing disinflation, a flat PC? 2021–23: inflation surge and painless disinflation with anchored expectations.</p>`,
      traps: ['In the shock period expected inflation does not move: it was formed earlier.', 'Draw expected inflation lagging actual inflation by one period under adaptive expectations.', 'With anchored expectations, actual = expected from the period after the shock on (if u = uⁿ).'],
    },
  ];
})();
