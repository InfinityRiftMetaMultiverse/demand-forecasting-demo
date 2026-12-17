# Inventory forecast verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 0 weeks | 2 weeks | 6 weeks |
|---|---|---|---|---|
| F-111 | Filters: sold 40, 44, 47, 52 a week; 90 in stock; 2-week lead | done | done | done |
| F-112 | Gloves: sold 20, 19, 21, 20; 200 in stock; 2-week lead | done | done | done |
| F-113 | Motors: sold 8, 9, 9, 10; 12 in stock; 4-week lead | review | review | review |
| F-114 | New valve: 1 week of sales | review | review | review |
| F-115 | Belts: sales file shows -400 | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **weekly filter demand** panel fits.
2. Set **Safety stock** to **6 weeks**. Confirm **F-111** shows “Draft order for 464 units, $2,784”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **2 weeks**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Reduce the buffer for replacement filters to one week. Apply each setting, then compare the highlighted F-111 record with its corresponding card. Reset the batch before performing the next check.
