# Inventory forecast contract

[Overview](../README.md) · [Rules](../rules.js)

## Safety stock

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 0 weeks | 2 weeks | 6 weeks | 1 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "F-111",
  "in": "Filters: sold 40, 44, 47, 52 a week; 90 in stock; 2-week lead",
  "h": [
    40,
    44,
    47,
    52
  ],
  "s": 90,
  "l": 2,
  "c": 6
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "F-111",
  "result": "done",
  "out": "Draft order for 156 units, $936",
  "why": "Needs 245 over 4 weeks, has 90"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
