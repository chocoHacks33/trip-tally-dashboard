const test = require("node:test");
const assert = require("node:assert/strict");
const { bookingBalance } = require("../app.js");

test("Flag overspending and remaining budget per trip", () => {
  assert.equal(bookingBalance({ budget: 20, booked: 20 }), "Fully allocated");
  assert.match(bookingBalance({ budget: 10, booked: 10.25 }), /Over budget by .*0.25/);
  assert.match(bookingBalance({ budget: 30, booked: 10 }), /Remaining .*20.00/);
});
