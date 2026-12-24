// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const { compare, gap } = require("./ratios.js");
const y1 = { revenue: 1000, cogs: 600, ebit: 150, interest: 30, netIncome: 90, currentAssets: 400, inventory: 100, totalAssets: 900, currentLiabilities: 200, totalLiabilities: 450, equity: 450 };
const get = (a, b, id) => compare(a, b).find(r => r.id === id);
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + " is not " + b);

test("known values", () => {
  const v = Object.fromEntries(compare(y1, y1).map(r => [r.id, r.after]));
  near(v.current, 2); near(v.quick, 1.5); near(v.grossMargin, 0.4); near(v.netMargin, 0.09);
  near(v.roa, 0.1); near(v.roe, 0.2); near(v.debtRatio, 0.5); near(v.interestCover, 5);
  near(v.assetTurnover, 10 / 9); near(v.inventoryDays, 100 / 600 * 365);
});
test("trend follows the meaning of the ratio", () => {
  assert.strictEqual(get(y1, { ...y1, netIncome: 120 }, "netMargin").trend, "better");
  assert.strictEqual(get(y1, { ...y1, inventory: 200 }, "inventoryDays").trend, "worse");
  assert.strictEqual(get(y1, { ...y1, currentAssets: 900 }, "current").trend, "");
});
test("dividing by zero gives no ratio", () => {
  assert.strictEqual(get(y1, { ...y1, interest: 0 }, "interestCover").after, null);
});
test("ROE has no meaning with negative equity", () => {
  assert.strictEqual(get(y1, { ...y1, equity: -5, netIncome: -10 }, "roe").after, null);
});
test("balance sheet check", () => {
  assert.strictEqual(gap(y1), 0);
  assert.strictEqual(gap({ ...y1, equity: 400 }), 50);
});
