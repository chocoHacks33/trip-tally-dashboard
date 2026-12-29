const test = require("node:test");
const assert = require("node:assert/strict");
const { tripCardMarkup, trips } = require("../app.js");

test("Display full departure and return dates on trip cards", () => {
  const html = tripCardMarkup({ ...trips[0], startDate: "2026-12-31", endDate: "2027-01-02" });
  assert.match(html, /datetime="2026-12-31">31 Dec 2026/);
  assert.match(html, /datetime="2027-01-02">2 Jan 2027/);
});
