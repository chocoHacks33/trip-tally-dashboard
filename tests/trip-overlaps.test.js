const test = require("node:test");
const assert = require("node:assert/strict");
const { overlappingTrips } = require("../app.js");

test("Warn when planned trips share nights", () => {
  const stay = (startDate, endDate) => ({ startDate, endDate });
  const a = stay("2027-01-01", "2027-01-05");
  const b = stay("2027-01-02", "2027-01-03");
  const c = stay("2027-01-05", "2027-01-08");
  assert.deepEqual(overlappingTrips([a, b, c, stay(b.startDate, b.startDate)]), new Set([a, b]));
});
