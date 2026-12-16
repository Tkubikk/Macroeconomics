/* Question bank: short answers, derivations, flashcards, graph scenarios. */
(function () {
  const r = String.raw;

  /* Short-answer questions. Each rubric line is worth one point. */
  const SHORT = [
    // national accounts
    { id: 'sa1', topic: 'accounts', q: 'In national accounting and disposable income, what is the difference between taxes and transfers, how do you calculate net taxes, and how do they affect GDP in a given year?', rubric: ['Taxes: compulsory payments from households/firms to the government; transfers: payments from the government without any good or service in return (pensions, benefits, subsidies).', r`Net taxes = taxes − transfers; disposable income \(Y_d=Y-T+TR\).`, 'Neither enters GDP directly: transfers are not part of G because nothing is produced in exchange.', r`They work indirectly through disposable income → consumption (e.g. +1 bn pensions: G unchanged, \(Y_d\) +1 bn, C rises by MPC × 1 bn, so GDP rises by that).`] },
    { id: 'sa2', topic: 'accounts', q: 'A police officer patrols the streets of Brno. How is the value of his services that enters GDP determined?', rubric: ['Government services are not sold on a market, so there is no market price.', 'They are imputed at cost of production.', 'Cost = compensation of the officer (wage incl. contributions) + intermediate inputs (fuel, uniform, equipment) + depreciation of capital (car, station).', 'It enters GDP on the expenditure side as government purchases G (value added is the wage + depreciation, no operating surplus).'] },
    { id: 'sa3', topic: 'accounts', q: 'You own your flat and pay no rent. How do national accounts treat the housing services you consume? Why?', rubric: ['Owner-occupiers consume housing services even without paying rent.', 'Statisticians impute a rent: what the flat would fetch on the market.', 'It counts as consumption and as (imputed) income of the owner, so GDP does not change when a tenant buys the flat they rent.'] },
    { id: 'sa4', topic: 'accounts', q: 'A bakery bakes baguettes but fails to sell some of them by the end of the year. How does this enter GDP under the expenditure approach?', rubric: ['GDP records production in the period it is produced, not when sold.', 'Unsold output is inventory investment: ΔInventories = production − sales, part of I.', 'So GDP includes the unsold baguettes (valued at cost/market value) in I; if they are sold next year, C rises and inventories fall, leaving that year’s GDP unaffected.'] },
    { id: 'sa5', topic: 'accounts', q: 'Explain the difference between the CPI and the GDP deflator. Why does the CPI tend to overstate inflation?', rubric: ['CPI: fixed basket of a typical household, Laspeyres (base-period quantity weights); deflator: all domestically produced final goods, Paasche (current quantity weights).', 'CPI includes imported consumer goods; the deflator includes investment and government goods but not imports.', 'CPI overstates: substitution towards cheaper goods ignored (fixed basket), new goods and quality improvements are hard to capture.'] },
    { id: 'sa6', topic: 'accounts', q: 'Why do we compare living standards across countries with GDP per capita at PPP rather than at market exchange rates?', rubric: ['Market exchange rates ignore differences in domestic price levels; non-traded services are much cheaper in poorer countries.', 'Exchange-rate swings change measured GDP without any change in what people can buy.', 'PPP values output with a common set of prices for the same basket, so it measures what residents can actually buy; per capita adjusts for population size.'] },
    // production / solow
    { id: 'sa7', topic: 'solow', q: 'What is the meaning of the golden rule in the Solow model?', rubric: ['The golden rule saving rate maximises steady-state consumption per worker.', r`Condition: \(f'(k_{GR})=\delta\) (or \(\delta+n\)): marginal product of capital equals the slope of break-even investment; for Cobb-Douglas \(s_{GR}=\alpha\).`, 'Above it (too much capital) the economy is dynamically inefficient: cutting saving raises consumption now and in the long run; below it, raising saving lowers consumption now but raises it later.'] },
    { id: 'sa8', topic: 'solow', q: 'Why can capital accumulation not sustain long-run growth of output per worker in the Solow model?', rubric: ['Diminishing marginal returns to capital: each extra unit of k adds less output.', 'Break-even investment (δ + n)k grows linearly with k, while investment sf(k) grows less than proportionally.', 'Eventually investment only replaces depreciated capital (and equips new workers): k and y are constant in the steady state, growth is only transitional.'] },
    { id: 'sa9', topic: 'solow', q: 'What does the Solow model say about convergence? Is it supported by data?', rubric: ['It predicts conditional convergence: countries with the same parameters (s, n, δ, A) converge to the same steady state, poorer ones growing faster because of diminishing returns.', 'Unconditional convergence (all poor countries catch up) is not predicted and is rejected by the data.', 'Conditional convergence is supported once differences are controlled for, and strongly within countries (regions with similar parameters).'] },
    { id: 'sa10', topic: 'solow', q: 'Half of the population suddenly disappears (capital survives). What happens to output per worker and total output in the Solow model, now and in the long run?', rubric: ['Capital per worker k doubles immediately, so output per worker rises on impact (less than double, diminishing returns).', 'Now k > k*: depreciation exceeds investment, k and y per worker fall gradually back to the unchanged steady state.', 'Total output falls immediately and stays lower; people are only temporarily richer per head.'] },
    { id: 'sa11', topic: 'solow', q: 'Why does faster population growth lower the steady-state living standard in the Solow model, while a larger population does not?', rubric: ['Constant returns to scale: doubling both K and L doubles Y, so the size of the population leaves y per worker unchanged.', r`Faster growth means capital dilution: break-even investment rises to \((\delta+n)k\) because new workers must be equipped with capital.`, 'The break-even line becomes steeper, so it crosses sf(k) at a lower k* and y*.'] },
    // tech
    { id: 'sa12', topic: 'tech', q: 'Why does knowledge (technology) allow sustained growth while physical capital does not?', rubric: ['Knowledge is non-rival: one idea can be used by many researchers and firms at once; a machine cannot.', 'No diminishing returns in the R&D equation: a larger stock of A makes researchers more productive (ΔA = zAL_a); capital has diminishing returns.', 'Knowledge does not depreciate and needs no output to maintain, so growth of A can continue for ever and drives growth of Y/L.'] },
    { id: 'sa13', topic: 'tech', q: 'Why might private firms invest too little in R&D? What can policy do?', rubric: ['Knowledge spillovers: others benefit from new ideas without paying (non-rival, hard to exclude), so private returns are below social returns.', 'Creative destruction works the other way (business stealing can induce too much R&D), but evidence says spillovers dominate: underinvestment.', 'Policy: patents (temporary monopoly, trade-off against diffusion), public research funding, R&D tax credits.'] },
    { id: 'sa14', topic: 'tech', q: 'Why is TFP computed as a residual, and what does it capture besides technology?', rubric: ['A (TFP) cannot be observed directly, while output, capital and labour are in the data; TFP growth is whatever output growth the inputs cannot explain (Solow residual).', 'It also captures measurement errors in Y, K, L, changes in utilisation of inputs (overtime, idle machines), omitted inputs (human capital, land, energy).', 'And reallocation of resources, management, institutions: so it is "a measure of our ignorance", noisy in the short run.'] },
    { id: 'sa15', topic: 'tech', q: 'What is a balanced growth path, and why do we model technology as labour-augmenting?', rubric: ['BGP: all variables grow at constant (possibly different) rates; per-effective-worker variables are constant.', 'Y/L, K/L, C/L and the real wage grow at g; Y and K at n + g; K/Y and the rental rate are constant, matching the stylised facts.', 'Only labour-augmenting (Harrod-neutral) technology gives a steady state with constant growth; with Cobb-Douglas all forms are equivalent anyway.'] },
    { id: 'sa16', topic: 'tech', q: 'According to the course, why are some countries rich and others poor?', rubric: ['More capital (higher saving, lower population growth) explains only part of the gap: Solow with identical technology predicts poor countries much richer than they are.', 'Large TFP differences are needed to explain income gaps.', 'Leading explanation: institutions (Acemoglu & Robinson): inclusive (property rights, contracts, competition) vs extractive; they persist because elites resist reform.'] },
    // labour
    { id: 'sa17', topic: 'labour', q: 'Describe the mechanism through which money illusion leads to wage cuts and through which it does not.', rubric: ['Money illusion: people judge wages in nominal rather than real terms.', 'Nominal wage cuts are perceived as unfair and resisted (downward nominal rigidity), so firms lay off workers instead of cutting wages.', 'With positive inflation a frozen nominal wage is a real wage cut that workers accept: real wages adjust quietly.', 'When inflation is near zero or negative this channel disappears, so labour markets clear less; an argument for a ≈2% target ("greasing the wheels").'] },
    { id: 'sa18', topic: 'labour', q: 'What does labour market hysteresis stand for, what can it lead to, and what is the empirical evidence?', rubric: [r`Temporary high unemployment raises the natural rate itself: \(u^n_{t+1}=u^n_t+\lambda(u_t-u^n_t)\).`, 'Channels: skill loss, lower search effort, employer stigma towards the long-term unemployed, lost networks, health; the job-finding rate falls with duration.', 'Consequences: recessions leave permanent scars, higher structural unemployment, lower potential output, slow recoveries.', 'Evidence: Ball & Onken (2022), 29 OECD countries 2001–2019: a 1 pp gap for a year raises the natural rate ≈0.16 pp; Di Bella et al. (2018) similar. Caveat: the natural rate is unobservable.'] },
    { id: 'sa19', topic: 'labour', q: 'What are the main roles of unemployment benefits? Name at least three with examples.', rubric: ['Insurance / consumption smoothing: income for a worker who lost a job (e.g. a closed factory).', 'Better matching: time to search for a job that fits skills, higher productivity and wages (an engineer does not need to take the first cashier job).', 'Macroeconomic automatic stabiliser: supports demand in recessions; social and psychological role: less poverty and stress, social stability.', 'Cost: raises the reservation wage and lowers the job-finding rate, so it can raise the natural rate; design (duration, lump sums) matters.'] },
    { id: 'sa20', topic: 'labour', q: 'Explain efficiency wages and why they can cause involuntary unemployment.', rubric: ['Firms cannot perfectly monitor effort.', 'Paying more than the worker’s outside option makes losing the job costly: less shirking, higher productivity, lower turnover.', 'So firms rationally keep wages above the market-clearing level and refuse cheaper unemployed applicants.', 'Labour supply exceeds demand at that wage: involuntary unemployment; it shifts the wage-setting curve up and raises the natural rate.'] },
    { id: 'sa21', topic: 'labour', q: 'Distinguish frictional, structural and cyclical unemployment. Which make up the natural rate?', rubric: ['Frictional: time needed to search and match (a graduate interviewing).', 'Structural: rigidities and mismatch: wages above clearing, skills or location mismatch, sectoral shifts (a closed plant, firms want other skills).', 'Cyclical: deviation caused by the business cycle (a hotel cutting staff in a recession). Natural = frictional + structural; actual = natural + cyclical.'] },
    { id: 'sa22', topic: 'labour', q: 'How do unions and minimum wages affect unemployment?', rubric: ['Minimum wage above the clearing wage of young/unskilled workers creates unemployment in those groups.', 'Unions bargain for higher wages for insiders; firms may hire fewer, outsiders cannot get in (insider–outsider).', 'But bargaining can also improve cooperation, productivity and stability, so the net effect is empirically unclear.'] },
    // money
    { id: 'sa23', topic: 'money', q: r`Explain what is meant by the demand for real money balances \((M/P)^d\). Why does it depend negatively on the nominal interest rate \(i\)?`, rubric: ['It is the quantity of purchasing power people want to hold in the form of money (liquid assets), because they care about what money buys, not the number of korunas.', r`\((M/P)^d=L(i,Y)\): it rises with real income (more transactions).`, 'Holding money has an opportunity cost: the return forgone on alternative assets.', r`Bonds earn \(r\) in real terms, cash earns \(-\pi^e\), so the cost is \(r+\pi^e=i\). Higher \(i\) → less money held (velocity rises).`] },
    { id: 'sa24', topic: 'money', q: 'What are the functions of money? Is a credit card money? A painting?', rubric: ['Medium of exchange, unit of account, store of value.', 'A credit card is a means of deferred payment (a loan), not money itself; the deposit used to pay the bill is.', 'A painting can be a store of value, but it is neither a medium of exchange nor a unit of account.'] },
    { id: 'sa25', topic: 'money', q: 'How is money created in a modern economy and what limits it?', rubric: ['Most money is commercial bank deposits; when a bank grants a loan it creates a new deposit, repayment destroys it.', 'Central banks steer short-term interest rates (reserves, facilities, repos) rather than fixing the money stock.', 'Lending is limited by credit demand, credit risk and profitability, capital and liquidity requirements, funding costs and monetary policy: broad money is largely endogenous.'] },
    { id: 'sa26', topic: 'money', q: 'Define seigniorage and the inflation tax. How are they related?', rubric: ['Seigniorage: real revenue the state obtains by issuing (non-interest-bearing) money: ΔM/P = g_M · M/P.', 'Inflation tax: the loss of purchasing power on money holdings caused by inflation: π · M/P.', 'With real growth, seigniorage exceeds the inflation tax because part of new money meets higher real money demand; heavy reliance on seigniorage means high inflation (hyperinflation).'] },
    { id: 'sa27', topic: 'money', q: 'What are the costs of expected and of unexpected inflation?', rubric: ['Expected: shoe-leather costs, menu costs, relative price distortions from infrequent changes, tax distortions (capital gains, bracket creep), inconvenience.', 'Unexpected: redistribution between creditors and debtors (π > πᵉ helps debtors), hurts fixed nominal pensions, uncertainty that risk-averse people dislike.', 'Higher inflation is also more variable; indexation can reduce costs.'] },
    { id: 'sa28', topic: 'money', q: 'What is the Fisher effect and does it hold in the short run?', rubric: [r`\(i\approx r^e+\pi^e\): with a constant expected real rate, +1 pp expected inflation raises the nominal rate by ≈1 pp.`, 'Ex ante real rate uses expected inflation, ex post uses actual inflation.', 'In the short run it is far from one-for-one (negative real rates in the 1970s, high real rates in the Volcker disinflation); it fits well over long periods.'] },
    { id: 'sa29', topic: 'money', q: 'Why do central banks target about 2% inflation rather than 0%?', rubric: ['Downward nominal wage rigidity: positive inflation lets real wages fall without nominal cuts.', 'CPI overstates true inflation (quality, new goods).', 'Buffer against deflation and the lower bound on interest rates.'] },
    // AS
    { id: 'sa30', topic: 'as', q: 'Why is the long-run aggregate supply vertical but the short-run one upward sloping?', rubric: ['Short run: some prices/wages are sticky or information is imperfect, so firms respond to higher prices (or demand) with more output.', 'All AS theories rely on lack of adjustment; once prices, wages and expectations adjust, output returns to its natural level.', 'So in the long run there is no relation between the price level and output (classical dichotomy, money neutral): LRAS vertical at ȳ.'] },
    { id: 'sa31', topic: 'as', q: 'Why are prices sticky? Give the main facts about price stickiness.', rubric: ['Reasons: long-term contracts, customer relationships, menu and managerial costs.', 'About 1/10 of prices change each month (≈10 months); big differences across categories (fuel vs services).', 'More frequent changes when inflation is high; seasonal (January re-pricing); many annual updates.'] },
    { id: 'sa32', topic: 'as', q: 'Does each shock shift the AS curve or move the economy along it: (i) oil price surge, (ii) fiscal stimulus, (iii) natural disaster destroying factories?', rubric: ['Oil price surge: cost shock, AS shifts up/left (higher prices at any output).', 'Fiscal stimulus: a demand shift; the economy moves along the AS to higher y and P.', 'Disaster: natural output falls (capital destroyed), AS shifts left.'] },
    { id: 'sa33', topic: 'as', q: 'Explain the imperfect-information model of aggregate supply.', rubric: ['Producers observe the price of their own product but not the general price level.', 'When all prices rise unexpectedly, they partly interpret it as a rise in their relative price and produce more.', r`So \(y=\bar y+\alpha(P-P^e)\); noisier signals or more volatile prices make producers react less: steeper AS.`] },
    { id: 'sa34', topic: 'as', q: 'Explain how sticky nominal wages generate an upward-sloping AS.', rubric: [r`Wages are set in advance on expected prices: \(W=P^e\bar w\).`, 'If the price level is unexpectedly high, the real wage W/P falls, labour gets cheaper, firms hire and produce more.', 'Downward rigidity is the stronger case: in a slump wages do not fall, firms cut output and jobs.'] },
    // PC
    { id: 'sa35', topic: 'pc', q: 'What three forces drive inflation according to the expectations-augmented Phillips curve?', rubric: [r`\(\pi_t=\pi^e_t-\beta(u_t-u^n)+\nu_t\).`, 'Expected inflation (built into wage and price setting); demand pull: unemployment below the natural rate raises inflation.', 'Cost push / supply shocks ν (oil, supply chains): everything that is neither expectations nor demand.'] },
    { id: 'sa36', topic: 'pc', q: 'What was the lesson of the 1970s for the Phillips curve?', rubric: ['The 1960s showed a stable trade-off between inflation and unemployment.', 'In the 1970s inflation expectations rose and oil shocks hit: inflation and unemployment rose together (stagflation), the curve shifted out.', 'Lesson: the trade-off is only short-run; expectations must be in the PC and policy cannot permanently buy lower unemployment with higher inflation.'] },
    { id: 'sa37', topic: 'pc', q: 'What is the sacrifice ratio and how does it depend on expectations?', rubric: ['Output lost (or extra unemployment, via Okun) per 1 pp reduction of inflation.', 'With adaptive expectations disinflation needs a long period of high unemployment: high sacrifice ratio.', 'With credible policy and forward-looking/anchored expectations, expectations fall directly: disinflation can be cheap (rational: even costless); Volcker and 2023 episodes.'] },
    { id: 'sa38', topic: 'pc', q: 'Why could inflation fall after 2022 without a rise in unemployment?', rubric: ['The surge was largely supply shocks (energy, supply chains) hitting when expectations were anchored.', r`With anchored expectations \(\pi^e-\pi^*=\psi(\pi_{t-1}-\pi^*)\), a temporary shock has a temporary effect.`, 'Central banks kept expectations anchored (unlike the 1970s), so inflation came down without a costly recession.'] },
  ];

  /* Derivations: reveal one step at a time. */
  const DERIV = [
    {
      id: 'd-as', topic: 'as', title: 'Aggregate supply from sticky prices', given: r`Flexible firms (share \(1-s\)): \(p_1=P+a(y-\bar y)\). Sticky firms (share \(s\)): \(p_2=P^e\).`,
      steps: [
        r`The price level is the weighted average of the two prices: \[P=s\,p_2+(1-s)\,p_1=sP^e+(1-s)\big[P+a(y-\bar y)\big]\]`,
        r`Collect \(P\) on the left: \(P-(1-s)P=sP^e+(1-s)a(y-\bar y)\), i.e. \(sP=sP^e+(1-s)a(y-\bar y)\).`,
        r`Divide by \(s\): \[P=P^e+\frac{(1-s)a}{s}(y-\bar y)\]`,
        r`Solve for output: \[y=\bar y+\alpha(P-P^e),\qquad \alpha=\frac{s}{(1-s)a}\]`,
        r`Comparative statics: \(\frac{\partial\alpha}{\partial s}=\frac{1}{(1-s)^2a}>0\) (more sticky firms → flatter AS, bigger output response). \(\frac{\partial\alpha}{\partial a}=-\frac{s}{(1-s)a^2}<0\) (prices react more → steeper AS). Limits: \(s\to0\) vertical, \(s\to1\) horizontal.`,
      ],
    },
    {
      id: 'd-sw', topic: 'as', title: 'Aggregate supply from sticky wages', given: r`Wages set one period ahead: \(W_t=P^e_t\bar w\). Labour demand gives output \(y_t=A-\beta\,W_t/P_t\).`,
      steps: [
        r`Substitute the wage: \(y_t=A-\beta\bar w\,\frac{P^e_t}{P_t}\).`,
        r`Real wage: \(\frac{W_t}{P_t}=\bar w\frac{P^e_t}{P_t}\). If \(P_t>P^e_t\) the real wage is below \(\bar w\).`,
        r`\(\frac{\partial y_t}{\partial P_t}=\beta\bar w\frac{P^e_t}{P_t^2}>0\), \(\frac{\partial (W_t/P_t)}{\partial P_t}<0\).`,
        r`Interpretation: an unexpected price rise lowers the real wage, labour is cheaper, firms hire and produce more: upward-sloping AS. When \(P=P^e\), \(y=A-\beta\bar w=\bar y\).`,
      ],
    },
    {
      id: 'd-pc', topic: 'pc', title: 'Phillips curve from AS and Okun’s law', given: r`AS: \(P_t=P^e_t+\frac1\alpha(Y_t-\bar Y)+\nu_t\). Okun: \(Y_t-\bar Y=-\beta'(u_t-u^n)\).`,
      steps: [
        r`Subtract last period's price level from both sides: \(P_t-P_{t-1}=(P^e_t-P_{t-1})+\frac1\alpha(Y_t-\bar Y)+\nu_t\).`,
        r`Define \(\pi_t=P_t-P_{t-1}\) and \(\pi^e_t=P^e_t-P_{t-1}\) (prices in logs): \(\pi_t=\pi^e_t+\frac1\alpha(Y_t-\bar Y)+\nu_t\).`,
        r`Insert Okun's law, with \(\beta=\beta'/\alpha\): \[\pi_t=\pi^e_t-\beta(u_t-u^n)+\nu_t\]`,
        r`With adaptive expectations \(\pi^e_t=\pi_{t-1}\): \(\pi_t-\pi_{t-1}=-\beta(u_t-u^n)+\nu_t\): unemployment above natural lowers the <i>change</i> of inflation.`,
      ],
    },
    {
      id: 'd-ga', topic: 'tech', title: 'Growth accounting equation', given: r`\(Y_t=A_tK_t^{\alpha}L_t^{1-\alpha}\).`,
      steps: [
        r`Take logs: \(\ln Y_t=\ln A_t+\alpha\ln K_t+(1-\alpha)\ln L_t\).`,
        r`Differentiate with respect to time; \(\frac{d\ln X}{dt}=\frac{\dot X}{X}=g_X\): \[g_Y=g_A+\alpha g_K+(1-\alpha)g_L\]`,
        r`Each input contributes its growth times its output elasticity = income share (\(\alpha\) for capital, \(1-\alpha\) for labour under perfect competition).`,
        r`TFP is the residual: \(g_A=g_Y-\alpha g_K-(1-\alpha)g_L\). With \(A=E^{1-\alpha}\): \(g_E=g_A/(1-\alpha)\). Dual: \(g_A=\alpha g_r+(1-\alpha)g_w\).`,
      ],
    },
    {
      id: 'd-solow', topic: 'solow', title: 'Fundamental Solow equation with population growth', given: r`\(K_{t+1}=(1-\delta)K_t+sY_t\), \(L_{t+1}=(1+n)L_t\), \(k=K/L\), \(y=f(k)\).`,
      steps: [
        r`Divide the capital equation by \(L_{t+1}=(1+n)L_t\): \(k_{t+1}=\frac{(1-\delta)k_t+sy_t}{1+n}\).`,
        r`Subtract \(k_t\): \(k_{t+1}-k_t=\frac{(1-\delta)k_t+sy_t-(1+n)k_t}{1+n}=\frac{sy_t-(\delta+n)k_t}{1+n}\).`,
        r`For small n: \[\Delta k_{t+1}\approx sf(k_t)-(\delta+n)k_t\]`,
        r`\((\delta+n)k\) is break-even investment: replace depreciation and equip new workers. With technology the same steps give \(\Delta\tilde k=sf(\tilde k)-(n+g+\delta)\tilde k\).`,
      ],
    },
    {
      id: 'd-ss', topic: 'solow', title: 'Steady state with Cobb-Douglas', given: r`\(y=Ak^{\alpha}\), \(\Delta k=sAk^{\alpha}-(\delta+n)k\).`,
      steps: [
        r`Steady state: \(\Delta k=0\Rightarrow sAk^{\alpha}=(\delta+n)k\).`,
        r`Divide by \(k^{\alpha}\): \(k^{1-\alpha}=\frac{sA}{\delta+n}\Rightarrow k^*=\left(\frac{sA}{\delta+n}\right)^{\frac1{1-\alpha}}\).`,
        r`\(y^*=A(k^*)^{\alpha}=A^{\frac1{1-\alpha}}\left(\frac{s}{\delta+n}\right)^{\frac{\alpha}{1-\alpha}}\), \(c^*=(1-s)y^*\), \(i^*=sy^*=(\delta+n)k^*\).`,
        r`Totals: \(K^*=k^*L\), \(Y^*=y^*L\) grow at \(n\); per-worker values are constant.`,
      ],
    },
    {
      id: 'd-gr', topic: 'solow', title: 'Golden rule saving rate', given: r`\(c^*(s)=(1-s)A\left(\frac{sA}{\delta}\right)^{\frac{\alpha}{1-\alpha}}\).`,
      steps: [
        r`Take logs: \(\ln c^*=\ln(1-s)+\frac{\alpha}{1-\alpha}\ln s+\text{const}\).`,
        r`First-order condition: \(-\frac{1}{1-s}+\frac{\alpha}{(1-\alpha)s}=0\).`,
        r`So \(\alpha(1-s)=(1-\alpha)s\Rightarrow s_{GR}=\alpha\).`,
        r`Equivalent slope condition: \(\max_k f(k)-\delta k\Rightarrow f'(k_{GR})=\delta\). With Cobb-Douglas \(f'(k)=\alpha f(k)/k\), and in steady state \(sf(k)/k=\delta\), so \(s=\alpha\).`,
      ],
    },
    {
      id: 'd-bath', topic: 'labour', title: 'Bathtub steady-state unemployment', given: r`\(\Delta U_{t+1}=sE_t-fU_t\), \(E_t+U_t=L\).`,
      steps: [
        r`Steady state: unemployment constant, \(sE=fU\).`,
        r`Use \(E=L-U\): \(s(L-U)=fU\Rightarrow sL=(s+f)U\).`,
        r`\[u^n=\frac{U}{L}=\frac{s}{s+f}\]`,
        r`Inverse: \(f=\frac{s(1-u)}{u}\). \(\frac{\partial u}{\partial f}=-\frac{s}{(s+f)^2}<0\): anything that lowers the job-finding rate (e.g. hysteresis) raises the natural rate.`,
      ],
    },
    {
      id: 'd-bgp', topic: 'tech', title: 'Growth of output per worker in the R&D model', given: r`\(Y=AK^{\alpha}L_y^{1-\alpha}\), \(g_A=z\ell L\), constant \(L\) and \(\ell\).`,
      steps: [
        r`Growth rates: \(g_Y=g_A+\alpha g_K+(1-\alpha)g_{L_y}\), and \(g_{L_y}=0\).`,
        r`On a BGP \(K/Y\) is constant (from \(\Delta K/K=sY/K-\delta\)), so \(g_K=g_Y\).`,
        r`Hence \(g_Y=g_A+\alpha g_Y\Rightarrow g_Y=\frac{g_A}{1-\alpha}=\frac{z\ell L}{1-\alpha}\), and with constant L this is also \(g_{Y/L}\).`,
        r`A rise in \(\ell\) raises the growth rate permanently (slope effect) but lowers \(L_y\) and thus the level of output on impact.`,
      ],
    },
    {
      id: 'd-factor', topic: 'production', title: 'Factor shares and zero profit', given: r`\(\max_{K,L}\ PAK^{\alpha}L^{1-\alpha}-wL-rK\).`,
      steps: [
        r`FOCs: \(r=P\alpha AK^{\alpha-1}L^{1-\alpha}=\alpha PY/K\), \(w=P(1-\alpha)AK^{\alpha}L^{-\alpha}=(1-\alpha)PY/L\).`,
        r`Payments: \(rK=\alpha PY\), \(wL=(1-\alpha)PY\): constant shares, independent of \(K,L\).`,
        r`Sum: \(rK+wL=PY\): total revenue = total cost, zero economic profit (CRS + perfect competition).`,
      ],
    },
    {
      id: 'd-md', topic: 'money', title: 'Opportunity cost of money is the nominal rate', given: r`Bonds pay nominal \(i\); cash pays nothing. Fisher: \(i\approx r+\pi^e\).`,
      steps: [
        r`Real return on bonds: \(r=i-\pi^e\). Real return on cash: \(0-\pi^e=-\pi^e\).`,
        r`Opportunity cost of cash: \(r-(-\pi^e)=r+\pi^e=i\). (Deposits paying \(i_m\): cost \(i-i_m\).)`,
        r`So \((M/P)^d=L(i,Y)\), and velocity \(V=\frac{Y}{L(i,Y)}\) rises with \(i\). QTM is the special case \(L=kY\).`,
      ],
    },
  ];

  /* Flashcards: front / back. */
  const CARDS = [
    ['GDP', 'Market value of all final goods and services produced within an economy in a given period.'],
    ['Value added', 'Sales − intermediate inputs. Summing it over firms avoids double counting.'],
    ['Expenditure identity', r`\(Y=C+I+G+NX\)`],
    ['Inventory investment', 'Production − sales; unsold output counts in I in the year it is produced.'],
    ['Imputed rent', 'Value of housing services of owner-occupiers, counted in C and GDP.'],
    ['Government services in GDP', 'Valued at cost of production: wages + intermediate inputs + depreciation.'],
    ['GNP', 'GDP + factor payments from abroad − factor payments to abroad.'],
    ['NNP', 'GNP − depreciation.'],
    ['Disposable income', r`\(Y_d=Y-T+TR\): income after taxes, plus transfers.`],
    ['GDP deflator', 'Nominal GDP / real GDP × 100. Paasche index, domestic output only.'],
    ['CPI', 'Laspeyres index of a fixed household basket; includes imports; overstates inflation.'],
    ['Laspeyres vs Paasche', r`Laspeyres: base-period quantities \(\frac{\sum p_tq_0}{\sum p_0q_0}\). Paasche: current quantities \(\frac{\sum p_tq_t}{\sum p_0q_t}\).`],
    ['Unemployment rate', 'U / labour force, where LF = E + U.'],
    ['Participation rate', 'Labour force / adult population.'],
    ['Stock vs flow', 'Stock: measured at a point in time (K, U). Flow: per unit of time (GDP, investment).'],
    ['Constant returns to scale', r`\(F(zK,zL)=zF(K,L)\)`],
    ['Inada conditions', r`\(\lim_{K\to0}MPK=\infty\), \(\lim_{K\to\infty}MPK=0\) (same for L).`],
    ['MPK for Cobb-Douglas', r`\(\alpha AK^{\alpha-1}L^{1-\alpha}=\alpha Y/K\)`],
    ['Capital and labour income shares', r`\(rK/Y=\alpha\), \(wL/Y=1-\alpha\); constant, sum to 1 (zero profit).`],
    ['Fundamental Solow equation', r`\(\Delta k=sf(k)-(\delta+n)k\)`],
    ['Break-even investment', r`\((\delta+n)k\); with technology \((\delta+n+g)\tilde k\).`],
    ['Solow steady state (Cobb-Douglas)', r`\(k^*=\left(\frac{sA}{\delta+n}\right)^{\frac1{1-\alpha}}\)`],
    ['Golden rule', r`Maximises steady-state c: \(f'(k_{GR})=\delta+n\), \(s_{GR}=\alpha\).`],
    ['Dynamic inefficiency', 'Saving above the golden rule: lower saving raises consumption now and forever.'],
    ['Conditional convergence', 'Countries with the same parameters converge to the same steady state; poorer ones grow faster.'],
    ['Balanced growth path', r`Per effective worker constant; \(Y/L\) grows at \(g\), \(Y\) at \(n+g\).`],
    ['Harrod-neutral technology', r`Labour-augmenting: \(Y=F(K,EL)\).`],
    ['AK model', r`\(y=Ak\), growth \(sA-\delta\): saving changes growth for ever.`],
    ['R&D equation', r`\(\Delta A_{t+1}=zA_tL_{a,t}\), \(g_A=z\ell L\).`],
    ['BGP growth in the R&D model', r`\(g_{Y/L}=\frac{g_A}{1-\alpha}=\frac{z\ell L}{1-\alpha}\)`],
    ['Non-rival', 'Can be used by many at once (ideas). Basis for growth without diminishing returns.'],
    ['Level vs slope shift', 'Higher s: level shift (parallel on log scale). More R&D: slope shift (faster growth).'],
    ['Growth accounting', r`\(g_Y=g_A+\alpha g_K+(1-\alpha)g_L\)`],
    ['Solow residual', r`\(g_A=g_Y-\alpha g_K-(1-\alpha)g_L\); captures technology plus mismeasurement, utilisation, omitted inputs.`],
    ['Labour-augmenting tech growth', r`\(g_E=g_A/(1-\alpha)\)`],
    ['Dual growth accounting', r`\(g_A=\alpha g_r+(1-\alpha)g_w\)`],
    ['Institutions (inclusive vs extractive)', 'Inclusive: property rights, contracts, broad opportunity. Extractive: elites capture benefits. Main explanation of TFP gaps.'],
    ['Natural rate of unemployment', 'Frictional + structural; the rate around which actual unemployment fluctuates.'],
    ['Bathtub steady state', r`\(u=\frac{s}{s+f}\)`],
    ['Job-finding rate from u', r`\(f=\frac{s(1-u)}{u}\)`],
    ['Reservation wage', 'Lowest wage a job seeker accepts today; rises with benefits and better prospects.'],
    ['Beveridge curve', r`Unemployment (x) vs vacancies (y); shifts out when matching efficiency falls. \(\theta=V/U\) is tightness.`],
    ['Efficiency wages', 'Paying above the market wage to raise effort and cut shirking/turnover; causes involuntary unemployment.'],
    ['Insider–outsider', 'Unions raise wages for insiders; outsiders cannot get jobs.'],
    ['Money illusion', 'Thinking in nominal terms: nominal cuts resisted, real cuts through inflation accepted.'],
    ['Hysteresis', r`\(u^n_{t+1}=u^n_t+\lambda(u_t-u^n_t)\): temporary unemployment raises the natural rate.`],
    ['Ball & Onken (2022)', '1 pp unemployment gap for a year → natural rate ≈ +0.16 pp long run (29 OECD countries, 2001–19).'],
    ['Active vs passive labour policy', 'Active: job offices, training, hiring subsidies. Passive: benefits, redundancy pay.'],
    ['Functions of money', 'Medium of exchange, unit of account, store of value.'],
    ['Fiat money', 'No intrinsic value; accepted by decree and because others accept it.'],
    ['M1 / M2 / M3 (CNB)', 'M1: currency + overnight deposits. M2: + deposits ≤2y, notice ≤3m. M3: + repos, MMF shares, debt ≤2y.'],
    ['Bank money creation', 'Loans create deposits, repayments destroy them; broad money is endogenous.'],
    ['Money demand', r`\((M/P)^d=L(i,Y)\), falls with \(i\), rises with \(Y\).`],
    ['Quantity equation', r`\(MV=PY\); \(\pi\approx g_M+g_V-g_Y\).`],
    ['Fisher equation', r`\((1+i)=(1+r)(1+\pi)\), \(i\approx r+\pi\).`],
    ['Ex ante vs ex post real rate', r`\(r^e=i-\pi^e\) vs \(r=i-\pi\).`],
    ['Seigniorage', r`Real revenue from issuing money: \(g_M\cdot M/P\).`],
    ['Inflation tax', r`\(\pi\cdot M/P\): loss of purchasing power of money holders.`],
    ['Monetary neutrality', 'Long run: money affects only nominal variables.'],
    ['Shoe-leather cost', 'Resources spent economising on cash holdings when inflation is high.'],
    ['Who loses when π > πᵉ?', 'Creditors (and fixed-pension receivers) lose; debtors win.'],
    ['Sticky-price AS', r`\(y=\bar y+\alpha(P-P^e)\), \(\alpha=\frac{s}{(1-s)a}\).`],
    ['Effect of s on AS', 'More sticky firms → larger α → flatter AS.'],
    ['Effect of a on AS', 'Prices more responsive to demand → smaller α → steeper AS.'],
    ['Staggered pricing', 'Firms changing prices at different times adjust only partly (relative prices), so adjustment is slow.'],
    ['Imperfect information AS', 'Firms mistake general price rises for relative ones and produce more.'],
    ['Phillips curve', r`\(\pi_t=\pi^e_t-\beta(u_t-u^n)+\nu_t\)`],
    ['Okun’s law', r`\(Y-\bar Y=-\beta(u-u^n)\)`],
    ['Adaptive expectations', r`\(\pi^e_t=\pi_{t-1}\): full inertia, temporary shocks have permanent effects.`],
    ['Anchored expectations', r`\(\pi^e_t-\pi^*=\psi(\pi_{t-1}-\pi^*)\), \(0<\psi<1\): inflation returns to target.`],
    ['Rational expectations disinflation', 'A credible new target moves expectations at once: disinflation can be costless.'],
    ['Sacrifice ratio', 'Output lost per 1 pp lower inflation.'],
    ['Cost-push inflation', 'Inflation from supply shocks ν (oil, supply chains).'],
    ['Demand-pull inflation', 'Inflation from unemployment below its natural rate.'],
    ['Stagflation', 'High inflation with high unemployment (1970s oil shocks + rising expectations).'],
  ];

  /* Graph scenarios for "predict the path" and the shock lab. */
  const GROWTH_LR = ['Higher level, same growth', 'Lower level, same growth', 'Back to the old path', 'Faster growth (steeper)', 'Slower growth (flatter)'];
  const PC_LR = ['Returns to the start', 'Stays permanently higher', 'Stays permanently lower'];
  const U_LR = ['Returns to the old level', 'Settles higher', 'Settles lower'];
  const IMP = ['Jumps up', 'Jumps down', 'No jump'];
  const solowBase = { s: 0.2, d: 0.08, a: 1 / 3, A: 1, n: 0, g: 0 };
  const solowG = { s: 0.2, d: 0.05, a: 1 / 3, A: 1, n: 0.01, g: 0.02 };
  const rndBase = { s: 0.2, d: 0.05, a: 1 / 3, z: 0.05, l: 0.2 };
  const pcBase = { target: 2, psi: 0.5, beta: 0.5 };
  const GV = [['y', 'Y/L'], ['c', 'C/L'], ['i', 'I/L'], ['k', 'K/L']];

  const SCEN = [
    { id: 'sc-s-up', model: 'solow', title: 'Solow: saving rate rises (below golden rule)', setup: 'Basic Solow, no population or technology growth. s rises permanently from 0.20 to 0.30 (α = 1/3, so still below the golden rule).', p: solowBase, shock: { type: 's', to: 0.3 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['No jump', 0], c: ['Jumps down', 0], i: ['Jumps up', 0], k: ['No jump', 0] }, explain: 'Capital is predetermined, so k and y do not move on impact. More of the same output is saved: i jumps up, c jumps down. Investment now exceeds break-even, k accumulates, y rises, and with it c and i, until the new higher steady state. Because the economy was below the golden rule, consumption ends higher than before (after an initial sacrifice).' },
    { id: 'sc-s-up-gr', model: 'solow', title: 'Solow: saving rate rises above the golden rule', setup: 'Basic Solow. s rises from 0.40 to 0.50 with α = 1/3: the economy already saves more than the golden rule.', p: { ...solowBase, s: 0.4 }, shock: { type: 's', to: 0.5 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['No jump', 0], c: ['Jumps down', 1], i: ['Jumps up', 0], k: ['No jump', 0] }, explain: 'Same mechanics as below the golden rule, but now the extra output from more capital is smaller than the extra depreciation it requires. Consumption drops and recovers only partly: it ends permanently lower. The economy becomes even more dynamically inefficient.' },
    { id: 'sc-s-down-gr', model: 'solow', title: 'Solow: saving rate falls from above the golden rule', setup: 'Basic Solow. s falls from 0.50 to 0.40, α = 1/3.', p: { ...solowBase, s: 0.5 }, shock: { type: 's', to: 0.4 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['No jump', 1], c: ['Jumps up', 0], i: ['Jumps down', 1], k: ['No jump', 1] }, explain: 'On impact consumption jumps up and investment down. Capital decumulates, output falls, consumption declines a bit but stays above its old level for ever: a free lunch, the hallmark of dynamic inefficiency.' },
    { id: 'sc-A', model: 'solow', title: 'Solow: one-off technology improvement', setup: 'Basic Solow. A rises permanently by 10%.', p: solowBase, shock: { type: 'A', to: 1.1 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['Jumps up', 0], c: ['Jumps up', 0], i: ['Jumps up', 0], k: ['No jump', 0] }, explain: 'Same inputs produce more: y, c, i jump up immediately. Investment now exceeds depreciation, capital accumulates, raising output further. The long-run gain is larger than the impact effect (here 1.1^(1/(1−α)) instead of 1.1).' },
    { id: 'sc-K', model: 'solow', title: 'Solow: 30% of capital destroyed', setup: 'Basic Solow economy in steady state; a war or disaster destroys 30% of the capital stock. Parameters unchanged.', p: solowBase, shock: { type: 'K', to: 0.3 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['Jumps down', 2], c: ['Jumps down', 2], i: ['Jumps down', 2], k: ['Jumps down', 2] }, explain: 'Capital falls at once, so y, c and i fall. Depreciation falls more than investment, so k grows back; growth is fast at first (high MPK), then slows. The steady state is unchanged: everything returns to the old level, like catching up with the group after tying your shoe.' },
    { id: 'sc-n', model: 'solow', title: 'Solow: faster population growth', setup: 'Basic Solow. Population growth n rises permanently from 0 to 2% a year.', p: solowBase, shock: { type: 'n', to: 0.02 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['No jump', 1], c: ['No jump', 1], i: ['No jump', 1], k: ['No jump', 1] }, explain: 'Nothing jumps per worker. Break-even investment (δ + n)k rises: capital is diluted among more workers, k declines, and y, c, i per worker follow, to a lower steady state. Total output now grows at n, but living standards are lower.' },
    { id: 'sc-g-s', model: 'solow', title: 'Solow with technology: higher saving rate', setup: 'Solow with n = 1% and g = 2% on its balanced growth path. s rises from 0.20 to 0.30. Variables per worker on a log scale.', p: solowG, shock: { type: 's', to: 0.3 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['No jump', 0], c: ['Jumps down', 0], i: ['Jumps up', 0], k: ['No jump', 0] }, explain: 'A level effect: Y/L and K/L grow faster than 2% for a while, then return to growth g on a parallel, higher path. C/L drops on impact, then grows faster and ends above the old path (below golden rule). The long-run growth rate is still g.' },
    { id: 'sc-g-down', model: 'solow', title: 'Solow with technology: slower technological progress', setup: 'Solow with n = 1%, g falls permanently from 2% to 1%. Per worker, log scale.', p: solowG, shock: { type: 'g', to: 0.01 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['No jump', 4], c: ['No jump', 4], i: ['No jump', 4], k: ['No jump', 4] }, explain: 'Nothing jumps; the slope of every per-worker path falls from 2% to 1%: the economy falls further behind the old path every year. (Capital per effective worker rises toward a higher steady state, which softens the slowdown during the transition.)' },
    { id: 'sc-rnd-l', model: 'rnd', title: 'R&D model: more workers in research (mock Q3)', setup: 'Y = A K^α L_y^(1−α), ΔA = zA L_a, L constant. At t₀ the research share ℓ rises permanently from 0.2 to 0.4. Log scale.', p: rndBase, shock: { type: 'l', to: 0.4 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['Jumps down', 3], c: ['Jumps down', 3], i: ['Jumps down', 3], k: ['No jump', 3] }, explain: 'Impact: fewer workers produce goods, so Y/L drops and with it C/L = (1−s)Y/L and I/L = sY/L. K/L cannot jump. Transition: technology grows faster from t₀ (g_A = zℓL), so output grows faster than before and overtakes the old path after some years; K/L first grows a little slower (lower investment), then speeds up. Long run: all four grow at the higher rate zℓL/(1−α): a slope shift, permanently above the old path.' },
    { id: 'sc-rnd-s', model: 'rnd', title: 'R&D model: higher saving rate', setup: 'Same R&D model; at t₀ s rises from 0.20 to 0.30, ℓ unchanged. Log scale.', p: rndBase, shock: { type: 's', to: 0.3 }, vars: GV, lrOpts: GROWTH_LR, ans: { y: ['No jump', 0], c: ['Jumps down', 0], i: ['Jumps up', 0], k: ['No jump', 0] }, explain: 'Output does not fall (no workers leave production). Consumption drops, investment jumps. Capital accumulates faster for a while, then diminishing returns bring growth back to g_A/(1−α): only a level shift. Contrast with more R&D: slope shift.' },
    { id: 'sc-pc-ad-sup', model: 'pc', mode: 'adaptive', title: 'Phillips curve: supply shock, adaptive expectations (mock Q5a)', setup: 'π = πᵉ − β(u − uⁿ) + ν, πᵉ = π₋₁. Start at 2%. One-period supply shock ν = +1 pp at t₀, u = uⁿ throughout.', p: pcBase, shock: { type: 'supply', size: 1, len: 1 }, vars: [['pi', 'π'], ['pie', 'πᵉ']], lrOpts: PC_LR, ans: { pi: ['Jumps up', 1], pie: ['No jump', 1] }, explain: 'In t₀ inflation jumps to 3%, expectations (formed before) stay at 2%. Next period people expect 3% and, with no shock and no slack, inflation equals expectations: 3% for ever. Expected inflation follows actual with a one-period lag. A temporary shock has a permanent effect: inflation has a unit root.' },
    { id: 'sc-pc-an-sup', model: 'pc', mode: 'anchored', title: 'Phillips curve: supply shock, anchored expectations (mock Q5b)', setup: 'πᵉ − π* = ψ(π₋₁ − π*), ψ = 0.5, π* = 2%. One-period supply shock ν = +1 pp at t₀.', p: pcBase, shock: { type: 'supply', size: 1, len: 1 }, vars: [['pi', 'π'], ['pie', 'πᵉ']], lrOpts: PC_LR, ans: { pi: ['Jumps up', 0], pie: ['No jump', 0] }, explain: 'In t₀ inflation jumps to 3%, expectations stay at 2%. Then expectations move only half of the deviation: 2.5%, and inflation equals them: 2.5%, then 2.25%, 2.125% … back to target. The credible target pulls expectations back, so the shock is temporary; ψ sets how slowly.' },
    { id: 'sc-pc-ad-dem', model: 'pc', mode: 'adaptive', title: 'Phillips curve: one-period recession, adaptive', setup: 'Adaptive expectations, β = 0.5. Unemployment is 1 pp above natural in t₀ only.', p: pcBase, shock: { type: 'demand', size: 1, len: 1 }, vars: [['pi', 'π'], ['pie', 'πᵉ']], lrOpts: PC_LR, ans: { pi: ['Jumps down', 2], pie: ['No jump', 2] }, explain: 'Slack lowers inflation by β·1 = 0.5 pp in t₀. Expectations follow next period, so inflation stays at 1.5% for ever although unemployment is back at its natural rate. A four-period recession would lower it by 0.5 pp each period.' },
    { id: 'sc-pc-an-dem', model: 'pc', mode: 'anchored', title: 'Phillips curve: one-period recession, anchored', setup: 'Anchored expectations, ψ = 0.5, β = 0.5. Unemployment 1 pp above natural in t₀ only.', p: pcBase, shock: { type: 'demand', size: 1, len: 1 }, vars: [['pi', 'π'], ['pie', 'πᵉ']], lrOpts: PC_LR, ans: { pi: ['Jumps down', 0], pie: ['No jump', 0] }, explain: 'Inflation falls to 1.5% in t₀, then expectations recover half the gap each period and inflation returns to 2%. A temporary demand shock has only a temporary effect.' },
    { id: 'sc-pc-ad-dem4', model: 'pc', mode: 'adaptive', title: 'Phillips curve: four-period recession, adaptive', setup: 'Adaptive expectations, β = 0.5. Unemployment 1 pp above natural for four periods from t₀.', p: pcBase, shock: { type: 'demand', size: 1, len: 4 }, vars: [['pi', 'π'], ['pie', 'πᵉ']], lrOpts: PC_LR, ans: { pi: ['Jumps down', 2], pie: ['No jump', 2] }, explain: 'Each period of slack lowers inflation by another 0.5 pp: 1.5, 1, 0.5, 0. When unemployment returns to natural, inflation stays at 0%. This is the costly disinflation of adaptive expectations: the sacrifice ratio here is 4 periods × 1 pp of extra unemployment for 2 pp less inflation.' },
    { id: 'sc-pc-rat', model: 'pc', mode: 'rational', title: 'Phillips curve: credible cut in the target, rational expectations', setup: 'The central bank credibly lowers its target from 2% to 0% at t₀; expectations are model-consistent (πᵉ = target).', p: pcBase, shock: { type: 'target', to: 0, len: 0 }, vars: [['pi', 'π'], ['pie', 'πᵉ']], lrOpts: PC_LR, ans: { pi: ['Jumps down', 2], pie: ['Jumps down', 2] }, explain: 'Expectations jump to the new target, and with no slack inflation equals expectations: disinflation is immediate and costless (no rise in unemployment). Under adaptive expectations the same disinflation would need years of high unemployment.' },
    { id: 'sc-bath-f', model: 'bathtub', title: 'Bathtub: job-finding rate falls permanently', setup: 'Monthly s = 1%, f falls from 19% to 12% (e.g. worse matching after skills mismatch).', p: { s: 0.01, f: 0.19 }, shock: { type: 'f', to: 0.12 }, vars: [['u', 'u (%)']], lrOpts: U_LR, ans: { u: ['No jump', 1] }, explain: 'Unemployment is a stock: it cannot jump. Fewer unemployed find jobs each month, inflows exceed outflows, the tub fills up until s(1−u) = fu again at u = s/(s+f) = 7.7% (from 5%).' },
    { id: 'sc-bath-hyst', model: 'bathtub', title: 'Bathtub: recession with hysteresis', setup: 'Separations double for 6 months (a recession), then return to normal. Long spells of unemployment lower the job-finding rate (hysteresis).', p: { s: 0.01, f: 0.19 }, shock: { type: 'recession', mult: 2, len: 6, lambda: 0.6 }, vars: [['u', 'u (%)']], lrOpts: U_LR, ans: { u: ['No jump', 1] }, explain: 'During the recession unemployment rises gradually (no jump: it is a stock). After it ends, unemployment falls but not to the old level, because the job-finding rate stayed lower: the natural rate itself has risen. Without hysteresis it would return to 5%.' },
  ];

  window.BANK = { SHORT, DERIV, CARDS, SCEN, IMP };
})();
