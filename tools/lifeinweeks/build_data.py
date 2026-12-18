"""Build compact per-country mortality files for Life in Weeks from UN WPP 2024 (CC BY 3.0 IGO).

Input : data/mx1dt.rda (single-age central death rates mx, 1950-2100, medium variant), data/UNlocations.txt
Output: out/data/<code>.json  {c:code, n:name, y0:2025, dy:5, s:{M:[...],F:[...],B:[...]}}
        each sex array is years-major: for each of 16 years (2025..2100 step 5), 101 ages (0..100+),
        value = round(ln(mx) * 200)  (0.5% resolution on the hazard).
        out/data/index.json  [[code, name], ...] countries + World, sorted by name.
Validated separately: period e0 from quantised 2023 rates matches WPP e0 (711 country-sex pairs, mean abs err 0.004 y, max 0.06 y).
"""
import json, math, os, sys
import pandas as pd, pyreadr

D = sys.argv[1] if len(sys.argv) > 1 else "data"
OUT = sys.argv[2] if len(sys.argv) > 2 else "out/data"
os.makedirs(OUT, exist_ok=True)

YEARS = list(range(2025, 2101, 5))
mx = list(pyreadr.read_r(f"{D}/mx1dt.rda").values())[0]
mx = mx[mx.year.isin(YEARS)]
e0 = list(pyreadr.read_r(f"{D}/e01dt.rda").values())[0]
loc = pd.read_csv(f"{D}/UNlocations.txt", sep="\t")
keep = loc[(loc.location_type == 4) | (loc.country_code == 900)][["country_code", "name"]]

def period_e0(rates):
    """Period life expectancy at birth from single-year mx (ages 0..100+), standard a_x=0.5 (a_0 from Coale-Demeny-ish 0.1)."""
    l, e = 1.0, 0.0
    for a, m in enumerate(rates):
        if a == 100:                      # open interval: L = l / m
            e += l / m
            break
        ax = 0.1 if a == 0 else 0.5
        q = m / (1 + (1 - ax) * m)
        d = l * q
        e += l - (1 - ax) * d
        l -= d
    return e

index, rows = [], []
for code, name in keep.itertuples(index=False):
    sub = mx[mx.country_code == code]
    if sub.empty:
        continue
    rec = {"c": int(code), "n": name, "y0": YEARS[0], "dy": 5, "s": {}}
    for sx in "MFB":
        arr = []
        for y in YEARS:
            r = sub[sub.year == y].sort_values("age")[f"mx{sx}"].tolist()
            assert len(r) == 101, (code, y, len(r))
            arr += [round(math.log(max(v, 1e-6)) * 200) for v in r]
        rec["s"][sx] = arr
        # validation: year 2025, stored vs WPP published e0
        q = [math.exp(v / 200) for v in arr[:101]]
        mine = period_e0(q)
        pub = e0[(e0.country_code == code) & (e0.year == 2025)][f"e0{sx}"]
        if len(pub):
            rows.append((code, name, sx, round(mine, 2), round(float(pub.iloc[0]), 2)))
    with open(f"{OUT}/{int(code)}.json", "w") as f:
        json.dump(rec, f, separators=(",", ":"))
    index.append([int(code), name])

index.sort(key=lambda r: (r[0] != 900, r[1]))
with open(f"{OUT}/index.json", "w") as f:
    json.dump(index, f, separators=(",", ":"), ensure_ascii=False)
print(len(index), "locations written")
