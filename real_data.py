# what do my checks say about the real trial? this puts every real blood pressure, pulse and temperature through them.
# the data is the public CDISC pilot copy of the same trial. 254 people joined it, 306 were seen.
#   python3 real_data.py ../trial-data-checks/data
import json, subprocess, sys
from collections import Counter
from pathlib import Path
import pandas as pd

here, data = Path(__file__).parent, Path(sys.argv[1])
vs = pd.read_sas(data / "vs.xpt", encoding="utf-8")
print(vs.groupby("VISITNUM").VISIT.first().to_dict())
box = {(815, "SYSBP"): "sys0", (815, "DIABP"): "dia0", (815, "PULSE"): "pulse0", (816, "SYSBP"): "sys1", (816, "DIABP"): "dia1", (816, "PULSE"): "pulse1",
       (817, "SYSBP"): "sys3", (817, "DIABP"): "dia3", (817, "PULSE"): "pulse3"}
forms, skipped = [], Counter()
plan = json.loads(subprocess.run(["node", "-e", "console.log(JSON.stringify(require('./study.js').STUDY.VISITS.map(v=>v.id)))"], cwd=here, capture_output=True, text=True).stdout)
for (who, n, name), rows in vs.groupby(["USUBJID", "VISITNUM", "VISIT"]):
    visit = "RT" if "RETRIEVAL" in name else str(int(n)) if float(n).is_integer() else str(n)
    if visit not in plan:
        skipped[f"{visit} {name}"] += 1
        continue
    f = {}
    for r in rows.itertuples():
        if r.VSTESTCD == "TEMP" and pd.notna(r.VSSTRESN): f["temp"] = round(float(r.VSSTRESN), 1)
        elif (r.VSTPTNUM, r.VSTESTCD) in box and pd.notna(r.VSSTRESN): f[box[r.VSTPTNUM, r.VSTESTCD]] = float(r.VSSTRESN)
    if f: forms.append({"who": who, "at": visit, "v": f})
js = """const K=require('./checks.js').CHECKS;let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{
console.log(JSON.stringify(JSON.parse(s).map(f=>({...f,hits:K.run('vitals',f.at,f.v,{data:{}}).map(c=>[c.id,c.kind,c.words])}))))})"""
out = json.loads(subprocess.run(["node", "-e", js], cwd=here, input=json.dumps(forms), capture_output=True, text=True).stdout)
hits = Counter((i, k, w) for f in out for i, k, w in f["hits"])
print("patients", len({f["who"] for f in out}), "forms", len(out), "forms with nothing to ask", sum(not f["hits"] for f in out))
for (i, k, w), n in hits.most_common(): print(f"{n:5}  {k:4} {i}. {w}")
print("visits in the real data that the plan's table does not have:", dict(skipped))
for f in out:
    for i, k, w in f["hits"]:
        if k == "stop": print("  stopped:", f["who"], "visit", f["at"], f["v"])
