const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), path = require("node:path");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", "redcap", f), "utf8").trim().split("\n").map((l) => l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, "")).slice(0, 18));
test("the REDCap file follows REDCap's own rules for names, types and columns", () => {
  const [head, ...rows] = read("data_dictionary.csv");
  assert.equal(head.length, 18); assert.equal(rows[0][0], "record_id");
  const names = rows.map((r) => r[0]);
  assert.equal(new Set(names).size, names.length);
  for (const r of rows) { assert.match(r[0], /^[a-z][a-z0-9_]{0,25}$/, r[0]); assert.ok(["text", "yesno", "dropdown", "calc"].includes(r[3])); if (r[3] === "dropdown") assert.match(r[5], /^1, .+ \| 2, /); }
  const used = rows.flatMap((r) => [...(r[11] + (r[3] === "calc" ? r[5] : "")).matchAll(/\[(\w+)\]/g)].map((m) => m[1]));
  for (const u of used) assert.ok(names.includes(u), u);
});
test("every form in the visit list is in the dictionary", () => {
  const forms = new Set(read("data_dictionary.csv").slice(1).map((r) => r[1])), events = new Set(read("events.csv").slice(1).map((r) => r[2]));
  for (const [, event, form] of read("forms_for_each_visit.csv").slice(1)) { assert.ok(forms.has(form), form); assert.ok(events.has(event), event); }
});
