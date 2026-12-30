// writes the REDCap files and the table that links the plan to the forms, all from study.js and checks.js.
//   node build_files.js
const fs = require("node:fs");
const { STUDY: S } = require("./study.js"), { CHECKS: K } = require("./checks.js");
const csv = (rows) => rows.map((r) => r.map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(",")).join("\n") + "\n";

const HEAD = ["Variable / Field Name", "Form Name", "Section Header", "Field Type", "Field Label", "Choices, Calculations, OR Slider Labels", "Field Note", "Text Validation Type OR Show Slider Number",
  "Text Validation Min", "Text Validation Max", "Identifier?", "Branching Logic (Show field only if...)", "Required Field?", "Custom Alignment", "Question Number (surveys only)", "Matrix Group Name", "Matrix Ranking?", "Field Annotation"];
// REDCap can hold a simple lowest and highest value. the checks that compare two boxes have to be typed into its data quality page by hand
const LIMITS = { mmse_total: [0, 30], vitals_temp: [30, 45], adas_eleven: [0, 70], adas_all: [0, 90], cibic_score: [1, 7], dad_score: [0, 100], npi_score: [0, 108] };
const SHOW = { person_menopause: "[person_sex] = '1'", exam_found: "[exam_result] = '2'", a1c_value: "", events_reason: "[events_serious] = '1'", events_phoned: "[events_serious] = '1' or [events_fainted] = '1'", events_stop: "[events_ongoing] <> '1'", meds_stop: "[meds_ongoing] <> '1'" };
const form = (f) => f.id.toLowerCase();
const name = (f, x) => `${form(f)}_${x.id.toLowerCase()}`;
const rows = [HEAD, ["record_id", "visit", "", "text", "Patient number", ...Array(13).fill("")]];
for (const f of S.FORMS) {
  let group = "";
  for (const x of f.fields) {
    const v = name(f, x), head = x.group && x.group !== group ? (group = x.group) : "";
    const type = { yn: "yesno", pick: "dropdown" }[x.type] || "text";
    const check = x.type === "date" ? "date_dmy" : x.type === "datetime" ? "datetime_dmy" : x.type === "num" ? (x.decimals ? "number" : "integer") : "";
    const [lo, hi] = LIMITS[v] || ["", ""];
    rows.push([v, form(f), head, type, x.label, x.type === "pick" ? x.options.map((o, i) => `${i + 1}, ${o.replace(/,/g, "")}`).join(" | ") : "", x.unit || "", check, lo, hi, v === "person_born" ? "y" : "", SHOW[v] || "", "", "", "", "", "", ""]);
  }
  if (f.id === "hachinski") rows.push(["hachinski_score", "hachinski", "", "calc", "Hachinski score, 4 or less to join", S.HACHINSKI.map(([, p], i) => `[hachinski_h${i + 1}]*${p}`).join("+"), ...Array(12).fill("")]);
}
fs.mkdirSync("redcap", { recursive: true });
fs.writeFileSync("redcap/data_dictionary.csv", csv(rows));
const event = (v) => (v.week === null ? (v.id === "ET" ? "Left early" : "Came back") : `Visit ${v.id}`);
const unique = (v) => event(v).toLowerCase().replace(/ /g, "_") + "_arm_1";
fs.writeFileSync("redcap/events.csv", csv([["event_name", "arm_num", "unique_event_name"], ...S.VISITS.map((v) => [event(v), 1, unique(v)])]));
fs.writeFileSync("redcap/forms_for_each_visit.csv", csv([["arm_num", "unique_event_name", "form"], ...S.VISITS.flatMap((v) => S.FORMS.filter((f) => f.at.includes(v.id)).map((f) => [1, unique(v), form(f)]))]));
fs.writeFileSync("redcap/forms_that_repeat.csv", csv([["event_name", "form_name", "custom_form_label"], ...S.VISITS.flatMap((v) => S.FORMS.filter((f) => f.many && f.at.includes(v.id)).map((f) => [unique(v), form(f), ""]))]));

const KIND = { stop: "Will not save", ask: "Saves and asks", act: "Tells you to do something", no: "Cannot join" };
const visits = S.VISITS.map((v) => v.id);
fs.writeFileSync("plan_to_forms.md", `# From the plan to the forms

Every form, the part of the plan it comes from, and the visits it is filled in at. ET is leaving early and RT is coming back after leaving. This page is written by \`build_files.js\`, so it cannot disagree with the real forms.

| Form | From | ${visits.join(" | ")} |
|---|---|${visits.map(() => ":-:|").join("")}
${S.FORMS.map((f) => `| ${f.name} | ${f.from} | ${visits.map((v) => (f.at.includes(v) ? "x" : "")).join(" | ")} |`).join("\n")}

## The ${K.C.length} checks

${K.C.filter((c) => c.from.startsWith("mine")).length} of them are mine. The plan does not ask for those, I put them in because somebody typing fast will need them.

| | Form | What the nurse reads | What happens | From |
|---|---|---|---|---|
${K.C.map((c) => `| ${c.id} | ${S.FORMS.find((f) => f.id === c.form).name} | ${c.words} | ${KIND[c.kind]} | ${c.from} |`).join("\n")}
`);
console.log(rows.length - 1, "boxes");
