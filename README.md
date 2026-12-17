# Stock forecasting and reorder suggestions

Too much of the wrong stock and not enough of the right one. This build forecasts weekly sales and suggests what to reorder before it runs out.

**What it changes:** The business knows what to order and when.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/demand-forecasting)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Load sales"] --> S1
  S1["Forecast demand"] --> S2
  S2["Count stock"] --> S3
  S3["Compare lead time"] --> S4
  S4["Suggest order"] --> S5
  S5["Buyer review"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Safety stock" set to 2 weeks:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| F-111 | Filters: sold 40, 44, 47, 52 a week; 90 in stock; 2-week lead | Done | Draft order for 156 units, $936 | Needs 245 over 4 weeks, has 90 |
| F-112 | Gloves: sold 20, 19, 21, 20; 200 in stock; 2-week lead | Done | No order needed | Needs 83 over 4 weeks, has 200 |
| F-113 | Motors: sold 8, 9, 9, 10; 12 in stock; 4-week lead | Needs a person | Suggest 60 units, $18,600 | Orders over $5,000 need the buyer |
| F-114 | New valve: 1 week of sales | Needs a person | Buyer sets the first order | Needs 4 weeks of sales to forecast |
| F-115 | Belts: sales file shows -400 | Stopped | File rejected | Negative sales would spoil the forecast |

Move the slider on the page and the results change.

## Rules it never breaks

- Bad data stops the run
- Large orders need a buyer
- New products are never guessed

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use BigQuery ML, Cloud Run, Cloud Scheduler, Cloud Storage, Looker Studio. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
