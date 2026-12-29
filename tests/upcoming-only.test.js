const test = require("node:test");
const assert = require("node:assert/strict");
const { upcomingTrips } = require("../app.js");

test("Exclude past departures from upcoming trip totals", () => {
  const trips = ["2026-12-31", "2027-01-01", "2027-01-02"].map(startDate => ({ startDate }));
  assert.deepEqual(upcomingTrips(trips, new Date(2027, 0, 1, 23)), trips.slice(1));
  assert.deepEqual(upcomingTrips(trips, new Date(2027, 0, 3)), []);
});
