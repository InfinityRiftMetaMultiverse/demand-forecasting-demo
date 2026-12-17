// Stock forecasting and reorder suggestions
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Stock forecasting and reorder suggestions",
  technology: "Google Cloud",
  steps: [
    "Load sales",
    "Forecast demand",
    "Count stock",
    "Compare lead time",
    "Suggest order",
    "Buyer review",
  ],
  setting: { label: "Safety stock", min: 0, max: 6, step: 1, value: 2, unit: " weeks" },
};

const samples = [
  {
    id: "F-111",
    in: "Filters: sold 40, 44, 47, 52 a week; 90 in stock; 2-week lead",
    h: [40, 44, 47, 52],
    s: 90,
    l: 2,
    c: 6,
  },
  {
    id: "F-112",
    in: "Gloves: sold 20, 19, 21, 20; 200 in stock; 2-week lead",
    h: [20, 19, 21, 20],
    s: 200,
    l: 2,
    c: 4,
  },
  {
    id: "F-113",
    in: "Motors: sold 8, 9, 9, 10; 12 in stock; 4-week lead",
    h: [8, 9, 9, 10],
    s: 12,
    l: 4,
    c: 310,
  },
  { id: "F-114", in: "New valve: 1 week of sales", h: [5], s: 30, l: 3, c: 20 },
  { id: "F-115", in: "Belts: sales file shows -400", h: [30, 31, -400, 29], s: 60, l: 2, c: 9 },
];

const decide = (r, k) => {
  if (r.h.some((x) => x < 0))
    return stop("File rejected", "Negative sales would spoil the forecast");
  if (r.h.length < 4)
    return review("Buyer sets the first order", "Needs 4 weeks of sales to forecast");
  const n = r.h.length,
    mx = (n - 1) / 2,
    my = r.h.reduce((a, b) => a + b) / n,
    b =
      r.h.reduce((a, y, i) => a + (i - mx) * (y - my), 0) /
      r.h.reduce((a, y, i) => a + (i - mx) ** 2, 0),
    w = r.l + k;
  let need = 0;
  for (let i = 0; i < w; i++) need += Math.max(0, my + b * (n + i - mx));
  const q = Math.ceil(need - r.s);
  if (q <= 0)
    return done(
      "No order needed",
      "Needs " + Math.round(need) + " over " + w + " weeks, has " + r.s,
    );
  const c = q * r.c;
  return c > 5000
    ? review("Suggest " + q + " units, " + money(c), "Orders over $5,000 need the buyer")
    : done(
        "Draft order for " + q + " units, " + money(c),
        "Needs " + Math.round(need) + " over " + w + " weeks, has " + r.s,
      );
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
