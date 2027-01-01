const test = require("node:test");
const assert = require("node:assert");
const { toPaise, showRupees, checkItem, checkPercent, totals } = require("../js/quote.js");

const chairs = { what: "Chair", quantity: 2, price: 50000 };

test("the discount comes first, then the tax", () => {
  assert.deepStrictEqual(totals([chairs], 10, 18), { sum: 100000, discount: 10000, tax: 16200, total: 106200 });
});

test("three times ₹0.10 is exactly ₹0.30", () => {
  const pens = { what: "Pen", quantity: 3, price: toPaise("0.10") };
  assert.strictEqual(showRupees(totals([pens], 0, 0).total), "₹0.30");
});

test("half a paisa is rounded up", () => {
  assert.strictEqual(totals([{ what: "Clip", quantity: 1, price: 50 }], 0, 5).tax, 3);
});

test("an empty quotation is 0", () => {
  assert.strictEqual(totals([], 10, 18).total, 0);
});

test("prices are read and shown exactly", () => {
  assert.strictEqual(showRupees(12345678), "₹1,23,456.78");
  assert.strictEqual(showRupees(-10000), "-₹100.00");
  assert.strictEqual(toPaise("19.99"), 1999);
  assert.strictEqual(toPaise("12.5"), 1250);
  for (const text of ["", "abc", "1.999", "-5", "1,000"]) assert.strictEqual(toPaise(text), null);
});

test("wrong input is refused", () => {
  assert.strictEqual(checkItem({ ...chairs, quantity: 0 }), "Enter a quantity of 1 or more.");
  assert.notStrictEqual(checkItem({ ...chairs, price: null }), "");
  assert.notStrictEqual(checkPercent(101), "");
  assert.strictEqual(checkPercent(0), "");
});
