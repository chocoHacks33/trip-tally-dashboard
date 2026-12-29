const test = require("node:test");
const assert = require("node:assert/strict");
const { tripCardMarkup, trips } = require("../app.js");

test("Render itinerary text as literal content", () => {
  const value = "<b>A & B</b>";
  const html = tripCardMarkup({ ...trips[0], destination: value, country: value, status: value, travelMode: value });
  assert.equal(html.includes("<b>"), false);
  assert.equal(html.split("&lt;b&gt;A &amp; B&lt;/b&gt;").length, 5);
});
