const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "F-111": ["done", "Draft order for 156 units, $936"],
  "F-112": ["done", "No order needed"],
  "F-113": ["review", "Suggest 60 units, $18,600"],
  "F-114": ["review", "Buyer sets the first order"],
  "F-115": ["stop", "File rejected"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 6 changes F-111", () => {
  const row = run(6).find((r) => r.id === "F-111");
  assert.deepEqual([row.result, row.out], ["done", "Draft order for 464 units, $2,784"]);
});
