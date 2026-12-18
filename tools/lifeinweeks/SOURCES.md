# Life in Weeks: source and claim check (December 14, 2026)

Every source the forecast uses. Each one has three questions, the same ones used for the essays:

1. **Quote:** is the quote stored in `evidence.js` copied word for word from the source?
2. **Citation:** do the authors, journal, year, volume and pages match the publisher's record?
3. **Claim and use:** does the model use the number the way the paper reports it, and no more?

How each was checked: quotes and numbers were copied from the abstract text that OpenAlex returns for each DOI. PubMed and Europe PMC were not reachable from the build machine, so **no quote has been machine-matched against PubMed yet.** Li 2018's Table 2 values come from the PMC full text (PMC6207481). The rows marked ✅ were checked by hand against those copies. Open each source once and tick it yourself.

## Summary

| | Count |
|---|---|
| Sources the model uses | 7 (UN WPP, Li, Jha, ERFC, Mandsager, Westbury, Thalén) |
| Display-only sources (insurance language) | 2 (Fulks/AAIM slides, Insurance.com) |
| Quotes checked against OpenAlex abstract text | 6 of 6 PubMed-indexed sources |
| Quotes matched against PubMed itself | **0, you check** |
| Volumes/pages not yet verified | 2 (ERFC 2015, Westbury 2024): shown as year only |
| Assumptions the papers do not supply | 7, listed below |

## Sources

| Source | Quote (in `evidence.js`) | Number used | Quote | Citation | Use |
|---|---|---|---|---|---|
| UN WPP 2024 (CC BY 3.0 IGO) | none | single-age death rates 2025–2100 | n/a | ✅ license file in PPgp/wpp2024 | ✅ e₀ reproduced for 711 country–sex pairs (max error 0.06 y) |
| Li 2018, *Circulation* 138(4):345–355, doi:10.1161/CIRCULATIONAHA.117.032047 | "0.26 (95% confidence interval [CI], 0.22-0.31) for all-cause mortality" | HR by number of habits 1, .79, .61, .47, .35, .26 (Table 2); PAR 60.7% | ✅ OpenAlex | ✅ PMC | ✅ LE gains at 50 within the paper's CIs (see validation) |
| Jha 2013, *NEJM* 368(4):341–350, doi:10.1056/NEJMsa1211128 | "Smokers lose at least one decade of life expectancy" | HR current vs never 2.8–3.0; ~90% of excess removed by quitting before 40 | ✅ OpenAlex | ✅ | ✅ survival 25→79 reproduced (men exact, women +3 points) |
| ERFC 2015, *JAMA*, doi:10.1001/jama.2015.7008 | "any combination of these conditions was associated with multiplicative mortality risk" | HRs 1.9 / 2.1 / 2.0 / 3.7 / 3.8 / 3.5 / 6.9 with CIs | ✅ OpenAlex | ⚠️ volume/pages not verified | ⚠️ model underestimates years lost at 60 by 1–2 y |
| Mandsager 2018, *JAMA Netw Open* 1(6):e183605, doi:10.1001/jamanetworkopen.2018.3605 | "elite vs low: adjusted hazard ratio [HR], 0.20; 95% CI, 0.16-0.24" | low vs elite 5.04, elite vs high 0.77, below vs above average 1.41 | ✅ OpenAlex | ✅ PMC | ⚠️ referred clinical population; gradient may be steeper than in the general public |
| Westbury 2024, *Aging Clin Exp Res*, doi:10.1007/s40520-024-02783-x | "Grip strength (hazard ratio (95% CI) per SD decrease: 1.14 (1.10,1.19))" | grip 1.14, gait 1.21 per SD | ✅ OpenAlex | ⚠️ volume/pages not verified | ⚠️ cohorts aged ~74; applied at all ages |
| Thalén 2024, *BMC Geriatr* 24:207, doi:10.1186/s12877-024-04786-9 | "decade of parental survival decreased the risk of offspring all-cause mortality by 22%" | HR 0.78 per decade of average parental attained age | ✅ OpenAlex | ✅ publisher page | ⚠️ no CI reported; Swedish 1953 cohort |
| Fulks 2023 (AAIM slides) | "Mortality = multiples of expected." | +100 debits = 200% | ✅ slides | ✅ | display only |
| Insurance.com 2026 | "Rates typically go up by 25% at each table level." | 25% per table | ✅ page | ✅ | display only; the page's own chart is inconsistent (A shown as 125%) |

## Assumptions the papers do not supply (your call)

1. **Li centering:** the average person's HR versus zero habits is 0.66, from 0.26 / (1 − 0.607). Drawn from 0.61–0.70 in the Monte Carlo.
2. **Skipped habits:** each counts as 40% likely to be low-risk.
3. **ERFC centering:** adult prevalence of diabetes 11%, heart attack 4%, stroke 3%, treated as independent.
4. **Fitness curve:** above- and below-average groups placed so their ratio is the published 1.41 and their midpoint sits on the low-to-high line.
5. **Overlap weights:** fitness counts at 25–75% if the activity habit is answered; grip and gait count at 25–75% if fitness is given; parents count at 50–100%.
6. **Former smokers who quit at 40 or later:** keep 25–55% of the excess risk.
7. **Past age 100:** the hazard keeps rising about 10% a year; the total multiple is limited to 0.25×–6×.

## An assumption the validation removed

Version 1 shrank every hazard ratio after age 75, and an early version of v2 after 60. Calibrating against Li (life expectancy gains at 50) and ERFC (years lost at 60) gave the best fit with **no shrinkage**, so it was removed. Run `node tools/lifeinweeks/validate.js` to reproduce every number on the page.
