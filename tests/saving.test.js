const test = require("node:test"), assert = require("node:assert");
const { STUDY: S } = require("../study.js"), { ENTRY: E } = require("../app.js"), { CHECKS: K } = require("../checks.js");
const now = new Date("2026-12-30T12:00").getTime();
test("a value that cannot be right is not saved, and leaves no history", () => {
  const p = E.blank("1");
  assert.equal(E.save(p, "4", "vitals", { temp: 98.6 }, { now }).saved, false);
  assert.deepEqual(p.data, {}); assert.equal(p.log.length, 0);
});
test("the first value needs no reason, and changing it does", () => {
  const p = E.blank("1");
  assert.ok(E.save(p, "4", "vitals", { temp: 36.6 }, { now }).saved);
  assert.ok(E.save(p, "4", "vitals", { temp: 36.9 }, { now }).needWhy);
  assert.equal(p.data[4].vitals.temp, 36.6);
  assert.ok(E.save(p, "4", "vitals", { temp: 36.9 }, { now, why: "read it wrong" }).saved);
  assert.deepEqual(p.log.map((l) => [l.from, l.to, l.why]), [[undefined, 36.6, ""], [36.6, 36.9, "read it wrong"]]);
});
test("wiping a value also needs a reason and stays in the history", () => {
  const p = E.blank("1");
  E.save(p, "4", "vitals", { temp: 36.6, pulse0: 70 }, { now });
  assert.ok(E.save(p, "4", "vitals", { pulse0: 70 }, { now }).needWhy);
  E.save(p, "4", "vitals", { pulse0: 70 }, { now, why: "wrong patient" });
  assert.deepEqual([p.log.at(-1).from, p.log.at(-1).to], [36.6, undefined]);
});
test("a question goes away when it is answered, and comes back if the form changes", () => {
  const p = E.blank("1");
  E.save(p, "4", "vitals", { sys0: 150, sys1: 126 }, { now });
  const [q] = E.questions(p, now);
  assert.equal(q.id, 26); assert.equal(E.answer(p, q.key, " "), false);
  E.answer(p, q.key, "she felt fine", { now });
  assert.equal(E.questions(p, now)[0].answer, "she felt fine");
  E.save(p, "4", "vitals", { sys0: 152, sys1: 120 }, { now, why: "typed it wrong" });
  assert.equal(E.questions(p, now)[0].answer, undefined);
});
test("changing the plan adds visits and moves nothing", () => {
  const p = E.blank("1");
  E.save(p, "5", "vitals", { pulse0: 70 }, { now }); E.save(p, "7", "vitals", { pulse0: 72 }, { now });
  const before = JSON.stringify(p), count = S.VISITS.length;
  E.changePlan(S); E.changePlan(S);
  assert.equal(S.VISITS.length, count + 3); assert.equal(JSON.stringify(p), before);
  const ids = S.VISITS.map((v) => v.id);
  assert.ok(ids.indexOf("3") < ids.indexOf("3.5") && ids.indexOf("3.5") < ids.indexOf("4") && ids.indexOf("5") < ids.indexOf("6") && ids.indexOf("6") < ids.indexOf("7"));
  assert.ok(K.missing(p, "6").some((f) => f.id === "monitorOff"));
});
