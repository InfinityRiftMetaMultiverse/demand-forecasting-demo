# Inventory forecast

**Infinity Rift**  ·  Stock forecasting and reorder suggestions

[Interactive demo](https://portfolio.infinityrift.com/projects/demand-forecasting) &nbsp; · &nbsp; [Walkthrough](https://portfolio.infinityrift.com/projects/demand-forecasting#v) &nbsp; · &nbsp; [Portfolio](https://portfolio.infinityrift.com)

![Weekly filter demand at the default setting](docs/preview.png)

Compare four weeks of sales with the projected replenishment window.

## Try a decision

Set **Safety stock** to **0 weeks**, then **6 weeks**. Follow **F-111** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 0 weeks | Draft order for 25 units, $150 | Needs 115 over 2 weeks, has 90 |
| 6 weeks | Draft order for 464 units, $2,784 | Needs 553 over 8 weeks, has 90 |

## Publication history

Published during the week of December 14, 2026 as a standalone demonstration. The scenario, sample records and decision rules illustrate a workflow pattern. The code and tests in this repository describe the public edition.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://portfolio.infinityrift.com)
