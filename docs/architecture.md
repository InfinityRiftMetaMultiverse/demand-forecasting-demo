# Inventory forecast architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Too much of the wrong stock and not enough of the right one. This build forecasts weekly sales and suggests what to reorder before it runs out.

```mermaid
flowchart LR
  S0["Load sales"] --> S1
  S1["Forecast demand"] --> S2
  S2["Count stock"] --> S3
  S3["Compare lead time"] --> S4
  S4["Suggest order"] --> S5
  S5["Buyer review"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **weekly filter demand** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Bad data stops the run
- Large orders need a buyer
- New products are never guessed

## Integration boundary

The broader architecture involves BigQuery ML, Cloud Run, Cloud Scheduler, Cloud Storage, Looker Studio. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
