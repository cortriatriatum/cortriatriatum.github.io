/* Life in Weeks: the forecast model.
   © 2026 Rick Mathews. All rights reserved. Death rates: UN World Population Prospects 2024 (CC BY 3.0 IGO).
   No DOM here, so the same file runs in the page and in node for the validation tests (tools/validate.js).

   ── The model in one paragraph ──────────────────────────────────────────────────────────────────────────
   h_you(age, year) = h_UN(age, year, country, sex) × exp( τ(age) · Σ_k w_k · (β_k(x_k) − c_k) )
   h_UN: single-age death rates from WPP 2024, read along the person's own cohort diagonal (age a+t in year Y+t),
   so projected mortality improvement is included. Each answered factor k adds a log hazard ratio β_k from one
   published cohort, re-centred by c_k so that the AVERAGE person scores 0 (the UN table already describes the
   average person, so an un-centred HR would double-count). w_k (0..1) removes overlap between factors that
   measure the same thing. τ(age) shrinks relative risks at old ages. Survival S(t) = exp(−∫h). Everything
   uncertain (each β's confidence interval, each centring constant, each overlap weight) is drawn 200 times
   (Monte Carlo) to give an interval around the forecast, not just a point.
*/
(function (root) {
  "use strict";
  const YR = 365.2425, WK = 7 / YR;

  /* ---------- baseline hazard ---------- */
  function hazardFn(rec, sex) {
    const arr = rec.s[sex], n = arr.length / 101, y0 = rec.y0, dy = rec.dy;
    const at = (i, a) => arr[i * 101 + a] / 200;
    return function (age, year) {
      let t = (year - y0) / dy; t = Math.max(0, Math.min(n - 1, t));
      const i = Math.min(n - 2, Math.floor(t)), f = t - i;
      const a = Math.max(0, Math.min(100, Math.floor(age)));
      let ln = at(i, a) * (1 - f) + at(i + 1, a) * f;
      if (age >= 100) ln += Math.log(1.1) * (age - 102);    // [assumption] past the open 100+ group, keep rising ~10%/yr
      return Math.min(Math.exp(ln), 1.5);
    };
  }

  /* ---------- helpers ---------- */
  const se = (lo, hi, z = 1.96) => (Math.log(hi) - Math.log(lo)) / (2 * z);   // SE of ln HR from a CI
  const probit = p => {                                    // percentile (0-1) -> z, Abramowitz-Stegun 26.2.23
    p = Math.min(.99, Math.max(.01, p)); const q = p < .5 ? p : 1 - p, t = Math.sqrt(-2 * Math.log(q));
    const z = t - (2.515517 + .802853 * t + .010328 * t * t) / (1 + 1.432788 * t + .189269 * t * t + .001308 * t ** 3);
    return p < .5 ? -z : z;
  };
  /* seeded normal + uniform so the interval does not flicker between renders */
  function rng(seed) { let s = seed >>> 0 || 1; const u = () => ((s = (s * 1664525 + 1013904223) >>> 0) + .5) / 4294967296;
    return { u, n: () => Math.sqrt(-2 * Math.log(u())) * Math.cos(6.283185307 * u()) }; }

  /* ---------- the evidence: one block per published source ---------- */
  /* Li 2018 (Table 2): HR by number of low-risk factors, all-cause, pooled NHS + HPFS. */
  const LI = { hr: [1, .79, .61, .47, .35, .26], lo: [1, .77, .59, .45, .33, .22], hi: [1, .81, .62, .49, .37, .31],
    /* centring: the abstract's PAR (60.7%) and HR5 (0.26) imply the cohort-average HR vs zero factors is
       0.26 / (1 − 0.607) = 0.662. [assumption] US adults score lower than these health professionals, so we
       let c range 0.61 (= HR for 2 factors) to 0.70. */
    c: [0.61, 0.70], pLow: 0.4 /* [assumption] chance an unanswered habit is low-risk, for partial answers */ };
  /* ERFC 2015 (abstract): HR vs no diabetes / stroke / MI, adjusted for age and sex. Keys: d s m. */
  const ERFC = { "": [1, 1, 1], d: [1.9, 1.8, 2.0], s: [2.1, 2.0, 2.2], m: [2.0, 1.9, 2.2], dm: [3.7, 3.3, 4.1], ds: [3.8, 3.5, 4.2],
    sm: [3.5, 3.1, 4.0], dsm: [6.9, 5.7, 8.3],
    /* [assumption] adult prevalence for centring: diabetes 11%, MI 4%, stroke 3%, independent. */
    prev: { d: .11, s: .03, m: .04 } };
  /* Mandsager 2018 (abstract): fitness groups by age/sex percentile. ln HR vs elite at each group's mid-percentile:
     low 1.617 (=ln 5.04), high 0.261 (=ln 1/0.77); above/below average are placed so that their ratio is the
     published 1.41 and their midpoint sits on the low-high line. */
  const FIT = { pts: [[12.5, 1.617], [37, 1.106], [62, 0.762], [86, 0.261], [98.8, 0]], w: [.25, .25, .25, .226, .023],
    se: se(4.10, 6.20) };
  /* Westbury 2024 (abstract): per SD lower grip 1.14 (1.10-1.19), slower gait 1.21 (1.17-1.26), mutually adjusted
     and adjusted for smoking, activity, alcohol, BMI, comorbidities and self-rated health. */
  const WB = { grip: [1.14, 1.10, 1.19], gait: [1.21, 1.17, 1.26] };
  /* Thalén 2024 (abstract): 22% lower offspring mortality per decade of average parental attained age.
     No CI reported. Centred at 82, the boundary of the paper's 2nd and 3rd quartiles (its median). */
  const PAR = { hr: 0.78, centre: 82, min: 55, max: 108 };

  /* overlap weights [low, high] for the Monte Carlo; the point estimate uses the middle. */
  const W = { fitWithLife: [.25, .75], wbWithFit: [.25, .75], parent: [.5, 1] };

  /* ---------- one draw of the total log HR ---------- */
  function lnHR(inp, draw) {   // draw: null for point estimate, or an rng
    const N = () => draw ? draw.n() : 0, U = (a, b) => draw ? a + (b - a) * draw.u() : (a + b) / 2;
    const parts = {}; let tot = 0;

    // 1. Lifestyle (Li): five habits -> score -> HR, marginalising unanswered habits.
    const habits = ["smoke", "bmi", "active", "alcohol", "diet"].map(k => typeof inp[k] === "string" ? false : inp[k]);
    const answered = habits.filter(v => v != null);
    if (answered.length) {
      const known = answered.filter(Boolean).length, miss = 5 - answered.length;
      const eps = N();   // one shared draw: the score HRs are correlated by construction
      let eh = 0;
      for (let j = 0; j <= miss; j++) {   // binomial over unanswered habits
        const p = binom(miss, j, LI.pLow), k = known + j;
        const b = Math.log(LI.hr[k]) + (k ? eps * se(LI.lo[k], LI.hi[k]) : 0);
        eh += p * Math.exp(b);
      }
      parts.life = Math.log(eh) - Math.log(U(LI.c[0], LI.c[1])); tot += parts.life;
    }
    // 1b. Smoking intensity (Jha): Li's score weights all five habits equally, so "not a never-smoker" costs only
    //     one step (~×1.3). Jha's current-vs-never HR (~2.9, adjusted for adiposity, alcohol and education) is
    //     much larger. For current and former smokers we add the gap: ln(Jha-implied HR) − ln(step already in
    //     the score). Former smokers keep (1 − reduction) of the excess: reduction ~90% if they quit before 40
    //     (abstract), ~60% if later [assumption, from the 10 vs 6 years gained for quitting at 25–34 vs 45–54].
    if (typeof inp.smoke === "string") {
      const hrCur = Math.exp(Math.log(2.9) + N() * se(2.4, 3.3, 2.576));     // 99% CI pooled from women/men
      const red = { cur: 0, q40: U(.85, .95), qlate: U(.45, .75) }[inp.smoke] ?? 0;
      const hrSm = 1 + (hrCur - 1) * (1 - red);
      const step = Math.exp(Math.log(LI.hr[4]) - Math.log(LI.hr[5]));         // one habit step at the top of the score (0.35/0.26)
      parts.smoke = Math.max(0, Math.log(hrSm) - Math.log(step)); tot += parts.smoke;
    }
    // 2. Conditions (ERFC): multiplicative, centred on assumed prevalence.
    if (inp.cond != null) {
      const key = ["d", "s", "m"].filter(c => inp.cond.includes(c)).join("");
      const r = ERFC[key], b = key ? Math.log(r[0]) + N() * se(r[1], r[2]) : 0;
      let c = 0;   // E[HR] in the population
      for (const k of Object.keys(ERFC)) if (k !== "prev") {
        let p = 1; for (const x of "dsm") p *= k.includes(x) ? ERFC.prev[x] : 1 - ERFC.prev[x];
        c += p * ERFC[k][0];
      }
      parts.cond = b - Math.log(c); tot += parts.cond;
    }
    // 3. Fitness (Mandsager): overlaps the 'active' habit.
    if (inp.fit != null) {
      const v = interp(FIT.pts, inp.fit) * (1 + N() * FIT.se / 1.617);
      const c = Math.log(FIT.pts.reduce((s, [, y], i) => s + FIT.w[i] * Math.exp(y), 0));
      const w = inp.active != null ? U(...W.fitWithLife) : 1;
      parts.fit = w * (v - c); tot += parts.fit;
    }
    // 4. Grip and gait (Westbury): already adjusted for lifestyle and comorbidity; overlap fitness.
    for (const k of ["grip", "gait"]) if (inp[k] != null) {
      const [h, lo, hi] = WB[k], beta = Math.log(h) + N() * se(lo, hi);
      const z = probit(inp[k] / 100), w = inp.fit != null ? U(...W.wbWithFit) : 1;
      parts[k] = w * (-z * beta - beta * beta / 2);   // −β²/2 = −ln E[exp(−zβ)] for z~N(0,1): centred
      tot += parts[k];
    }
    // 5. Parents (Thalén): average parental attained age.
    if (inp.par != null) {
      const x = Math.min(PAR.max, Math.max(PAR.min, inp.par));
      parts.par = U(...W.parent) * Math.log(PAR.hr) * (x - PAR.centre) / 10; tot += parts.par;
    }
    return { tot: Math.max(Math.log(0.25), Math.min(Math.log(6), tot)), parts };
  }
  function interp(pts, x) {
    if (x <= pts[0][0]) return pts[0][1]; if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
  }
  function binom(n, k, p) { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c * p ** k * (1 - p) ** (n - k); }

  /* τ(age): an option for relative risks to shrink with age. tools/validate.js fits it against two published
     results (Li 2018 gains at 50; ERFC 2015 years lost at 60) and the best fit is NO shrinkage (τ = 1): any
     taper makes both fits worse. So τ = 1, kept as a switch for testing. */
  const TAU = { a0: 200, a1: 201, end: 1 };
  const taper = age => age <= TAU.a0 ? 1 : age >= TAU.a1 ? TAU.end : 1 - (1 - TAU.end) * (age - TAU.a0) / (TAU.a1 - TAU.a0);

  /* ---------- forecast ---------- */
  function forecast(rec, sex, ageNow, yearNow, lnhr = 0, opts = {}) {
    const h = hazardFn(rec, sex), S = [1], period = opts.period;
    let s = 1, e = 0, k = 0;
    while (s > 1e-4 && ageNow + k * WK < 125) {
      const a = ageNow + (k + .5) * WK, y = period ? yearNow : yearNow + (k + .5) * WK;
      s *= Math.exp(-h(a, y) * Math.exp(lnhr * taper(a)) * WK);
      S.push(s); e += (S[k] + s) / 2 * WK; k++;
    }
    const ageAt = q => { for (let i = 1; i < S.length; i++) if (S[i] <= q) return ageNow + (i - 1 + (S[i - 1] - q) / (S[i - 1] - S[i])) * WK; return ageNow + S.length * WK; };
    return { S, expectedYears: e, p90: ageAt(.9), p50: ageAt(.5), p10: ageAt(.1), p01: ageAt(.01) };
  }

  /* interval: 200 draws of everything uncertain -> 10th and 90th percentile of the median age */
  function interval(rec, sex, ageNow, yearNow, inp, n = 200) {
    const r = rng(1234567), meds = [];
    for (let i = 0; i < n; i++) meds.push(forecast(rec, sex, ageNow, yearNow, lnHR(inp, r).tot).p50);
    meds.sort((a, b) => a - b);
    return { lo: meds[Math.floor(n * .1)], hi: meds[Math.floor(n * .9)] };
  }

  /* insurance view: hazard multiple -> underwriting language. Numerical rating: 100% = standard, +100 debits = 200%;
     table ratings add 25% each (sources in the evidence list). Insured "standard" is not the population average,
     so this is a translation of the multiple, not a quote of any insurer's class. */
  function insurance(hr) {
    const pct = Math.round(hr * 100), debits = pct - 100;
    let cls;
    if (pct < 75) cls = "better than the best preferred class"; else if (pct < 90) cls = "preferred range";
    else if (pct <= 125) cls = "standard range"; else { const t = Math.min(16, Math.round((pct - 100) / 25)); cls = `about table ${t} (${String.fromCharCode(64 + t)})`; }
    return { pct, debits, cls };
  }

  const api = { forecast, interval, lnHR, insurance, hazardFn, taper, TAU, LI, ERFC, FIT, WB, PAR, W, YR, WK, probit, rng };
  if (typeof module !== "undefined") module.exports = api; else root.LIW = api;
})(this);
