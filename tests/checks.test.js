// node --test tests/*.test.js
// every check gets one form that should set it off and one that should not
const test = require("node:test"), assert = require("node:assert");
const { STUDY: S } = require("../study.js"), { CHECKS: K } = require("../checks.js");
const NOW = new Date("2026-12-30T12:00").getTime();
const all = (list, v) => Object.fromEntries(list.map(([k]) => [k, v]));
const p = { data: {
  1: { visit: { date: "2026-06-01" }, consent: { date: "2026-06-01", patient: "yes", carer: "yes" }, mmse: { total: 18 }, hachinski: { h1: "no", h9: "yes" }, eligible: { ...all(S.JOIN, "yes"), ...all(S.KEEP_OUT, "no") },
    exam: { weight: 70, height: 165, result: "Normal" }, ecg: { rate: 66 }, blood: { alt: 20, glucose: 240 } },
  2: { visit: { date: "2026-06-12" } }, 3: { visit: { date: "2026-06-15" } } } };
const without = (...path) => { const q = structuredClone(p); let o = q.data; for (const k of path.slice(0, -1)) o = o[k]; delete o[path.at(-1)]; return q; };
const row = (r) => ({ rows: [r] });
const bp = { sys0: 130, dia0: 80, pulse0: 70, sys1: 126, dia1: 80, pulse1: 74, sys3: 128, dia3: 80, pulse3: 72, temp: 36.6 };
const wrongJoin = { data: { ...p.data, 1: { ...p.data[1], eligible: { ...p.data[1].eligible, i7: "no" } } } };
// check number: [visit, sets it off, does not, patient if it is not the usual one]
const CASES = {
  1: ["4", { date: "2027-02-01" }, { date: "2026-06-29" }], 2: ["3", { date: "2026-06-02" }, { date: "2026-06-15" }], 3: ["4", { date: "2026-07-20" }, { date: "2026-06-30" }],
  4: ["1", { date: "2026-06-01", patient: "yes", carer: "no" }, { date: "2026-06-01", patient: "yes", carer: "yes" }], 5: ["1", { date: "2026-06-02" }, { date: "2026-05-30" }],
  6: ["1", { born: "1976-06-02" }, { born: "1976-06-01" }], 7: ["1", { sex: "Female", menopause: "no" }, { sex: "Male" }], 8: ["1", { born: "1901-01-01" }, { born: "1941-01-01" }],
  9: ["1", { total: 31 }, { total: 30 }], 10: ["1", { total: 24 }, { total: 23 }], 11: ["1", { h1: "yes", h3: "yes", h9: "yes" }, { h1: "yes", h3: "yes" }],
  12: ["1", { date: "2025-05-20" }, { date: "2026-01-20" }], 13: ["1", { fits: "no" }, { fits: "yes" }], 14: ["1", { ...all(S.JOIN, "yes"), i8: "no" }, all(S.JOIN, "yes")],
  15: ["1", { ...all(S.KEEP_OUT, "no"), e25: "yes" }, all(S.KEEP_OUT, "no")], 16: ["1", { i3: "no" }, { i3: "yes", i4: "yes" }],
  17: ["3", { number: "1001" }, { number: "1001" }, wrongJoin], 18: ["3", {}, {}, without(1, "consent")], 19: ["3", {}, {}, without(1, "ecg")],
  20: ["4", { ...bp, sys1: 80, dia1: 126 }, bp], 21: ["4", { ...bp, sys0: 230 }, bp], 22: ["4", { ...bp, pulse3: 172 }, bp], 23: ["1", { ...bp, pulse0: 104 }, bp], 24: ["4", { ...bp, temp: 98.2 }, bp],
  25: ["4", { ...bp, temp: 33.6 }, bp], 26: ["4", { ...bp, sys3: 108 }, bp], 27: ["1", { weight: 7 }, { weight: 70 }], 28: ["13", { weight: 60 }, { weight: 66 }], 29: ["1", { result: "Something found" }, { result: "Something found", found: "Murmur" }],
  30: ["1", { rate: 50 }, { rate: 51 }], 31: ["4", { rate: 190 }, { rate: 80 }], 32: ["3", { hours: 9, sleep: 2 }, { hours: 22, sleep: 7 }], 33: ["3", { hours: 9, sleep: 10 }, { hours: 9, sleep: 4 }],
  34: ["4", { alt: 121 }, { alt: 120 }], 35: ["4", { alt: 130, ggt: 510 }, { alt: 130, ggt: 90 }], 36: ["4", { eos: 1.6 }, { eos: 1.5 }], 37: ["4", { eos: 0.7 }, { eos: 0.6 }], 38: ["4", { potassium: 41 }, { potassium: 4.1 }],
  39: ["1", { folate: 26 }, { folate: 26, vitamins: "yes" }], 40: ["1", { tsh: 0.2 }, { tsh: 0.2, thyroid: "yes" }], 41: ["1", { syphilis: "Positive" }, { syphilis: "Negative" }], 42: ["1", { value: 9.6 }, { value: 9.5 }],
  43: ["1", { diabetic: "no" }, { diabetic: "no", value: 6.1 }], 44: ["4", { taken: "2026-06-29" }, { taken: "2026-06-29T10:15" }], 45: ["4", { taken: "2026-06-29T10:15", patch: "2026-06-29T10:40" }, { taken: "2026-06-29T10:15", patch: "2026-06-29T07:40" }],
  46: ["4", { back: 40, lastOut: 30 }, { back: 30, lastOut: 30 }], 47: ["4", { reduced: "yes" }, { reduced: "no" }], 48: ["4", { replaced: 3 }, { replaced: 2 }], 49: ["3", { eleven: 71 }, { eleven: 70 }], 50: ["3", { eleven: 30, all: 28 }, { eleven: 30, all: 38 }],
  51: ["3", { score: 8 }, { score: 4 }], 52: ["3", { score: 101 }, { score: 88 }], 53: ["3", { score: 109 }, { score: 108 }], 54: ["4", row({ start: "2026-06-20", stop: "2026-06-18" }), row({ start: "2026-06-18", stop: "2026-06-20" })],
  55: ["4", row({ ongoing: "yes", stop: "2026-06-20" }), row({ ongoing: "yes" })], 56: ["4", row({ start: "2026-05-02" }), row({ start: "2026-06-20" })], 57: ["4", row({ serious: "yes" }), row({ serious: "yes", reason: "Hospital" })],
  58: ["4", row({ serious: "yes", reason: "Hospital" }), row({ serious: "yes", reason: "Hospital", phoned: "2026-06-20" })], 59: ["4", row({ fainted: "yes" }), row({ fainted: "no" })], 60: ["4", row({ reason: "Hospital", serious: "no" }), row({ reason: "Hospital", serious: "yes" })],
  61: ["4", row({ start: "2026-06-20", stop: "2026-06-18" }), row({ start: "2026-06-18" })], 62: ["4", row({ ongoing: "yes", stop: "2026-06-20" }), row({ ongoing: "no", stop: "2026-06-20" })],
  63: ["1", row({ name: "Oxybutynin 5mg", stop: "2026-06-08" }), row({ name: "Oxybutynin 5mg", stop: "2026-05-20" })], 64: ["1", {}, { date: "2026-06-01" }],
};
for (const c of K.C) {
  test(`${c.id}. ${c.words}`, () => {
    const [at, bad, good, other] = CASES[c.id];
    const goes = (v, who) => K.run(c.form, at, v, who, NOW).some((x) => x.id === c.id);
    assert.ok(goes(bad, other || p), "it should have gone off");
    assert.ok(!goes(good, p), "it should have stayed quiet");
  });
}
test("every check belongs to a real form", () => K.C.forEach((c) => assert.ok(S.FORMS.some((f) => f.id === c.form), c.id)));
test("every visit in the plan has forms, and every form has a visit", () => { S.VISITS.forEach((v) => assert.ok(S.FORMS.filter((f) => f.at.includes(v.id)).length > 2, v.id)); S.FORMS.forEach((f) => assert.ok(f.at.length)); });
test("an allowed medicine is not flagged", () => assert.equal(K.run("meds", "1", row({ name: "Amlodipine 5mg", ongoing: "yes" }), p, NOW).length, 0));
