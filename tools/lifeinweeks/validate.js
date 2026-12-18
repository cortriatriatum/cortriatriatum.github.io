/* Validation of the Life in Weeks model against published results (ground truth).
   Run from the repo root: node tools/lifeinweeks/validate.js
   Targets (verbatim numbers from the abstracts):
   - Li 2018: life expectancy at 50 with 5 vs 0 low-risk factors: women +14.0 (11.8-16.2), men +12.2 (10.1-14.2);
     levels: women 29.0 / 43.1, men 25.5 / 37.6. Death rates: US 2014 (Li used CDC WONDER 2014).
   - ERFC 2015: at 60, any 2 of diabetes/stroke/MI -> 12 years lost; all 3 -> 15 years lost. Death rates: US ~2010. */
const M = require("../../lifeinweeks/model.js"), T = require("./validation_tables.json");
const e = (rec, sex, age, year, ln) => M.forecast(rec, sex, age, year + .5, ln, { period: true }).expectedYears;
const c = (M.LI.c[0] + M.LI.c[1]) / 2;
function run(tau, quiet) {
  Object.assign(M.TAU, tau);
  const r = [];
  for (const [sx, d, lv0, lv5] of [["F", 14.0, 29.0, 43.1], ["M", 12.2, 25.5, 37.6]]) {
    const z = e(T.us2014, sx, 50, 2014, Math.log(1 / c)), f = e(T.us2014, sx, 50, 2014, Math.log(.26 / c));
    r.push({ target: `Li ${sx} gain 5 vs 0 at 50`, want: d, got: f - z, lv: `0:${z.toFixed(1)} (pub ${lv0})  5:${f.toFixed(1)} (pub ${lv5})` });
  }
  const ref = e(T.us2010, "B", 60, 2010, 0);
  const two = ["dm", "ds", "sm"].map(k => ref - e(T.us2010, "B", 60, 2010, Math.log(M.ERFC[k][0]))).reduce((a, b) => a + b) / 3;
  const three = ref - e(T.us2010, "B", 60, 2010, Math.log(M.ERFC.dsm[0]));
  r.push({ target: "ERFC any 2 conditions, years lost at 60", want: 12, got: two });
  r.push({ target: "ERFC all 3 conditions, years lost at 60", want: 15, got: three });
  const sse = r.reduce((s, x) => s + (x.got - x.want) ** 2, 0);
  if (!quiet) for (const x of r) console.log(x.target.padEnd(42), "published", String(x.want).padStart(5), " model", x.got.toFixed(2).padStart(6), " error", (x.got - x.want).toFixed(2).padStart(6), x.lv || "");
  return sse;
}
function jha() {
  console.log("\n— Jha 2013: never vs current smokers (other habits average), US 2014 rates —");
  for (const [sx, s0, s1] of [["F", 70, 38], ["M", 61, 26]]) {
    const o = { bmi: null, active: null, alcohol: null, diet: null };
    const f = inp => M.forecast(T.us2014, sx, 25, 2014.5, M.lnHR(inp, null).tot, { period: true });
    const nv = f({ ...o, smoke: true }), cu = f({ ...o, smoke: "cur" }), k = Math.round(54 / M.WK);
    console.log(`${sx}: P(25→79) never ${(nv.S[k] * 100).toFixed(0)}% (pub ${s0}%), current ${(cu.S[k] * 100).toFixed(0)}% (pub ${s1}%); years lost ${(nv.expectedYears - cu.expectedYears).toFixed(1)} (pub >10)`);
  }
}
console.log("— no taper (constant HR at all ages) —"); run({ a0: 200, a1: 201, end: 1 });
let best = null;
for (let a0 = 40; a0 <= 100; a0 += 5) for (let end = .1; end <= 1.001; end += .05) {
  const s = run({ a0, a1: 100, end }, true); if (!best || s < best.s) best = { s, a0, end: +end.toFixed(2) };
}
console.log(`\n— calibrated taper: full effect to ${best.a0}, linear to ${best.end} at 100 (RMSE ${Math.sqrt(best.s / 4).toFixed(2)} y) —`);
run({ a0: best.a0, a1: 100, end: best.end });
jha();
