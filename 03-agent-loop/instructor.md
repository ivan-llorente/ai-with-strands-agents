# Teaching session 03

**Before class** use the reading and slides for a 20-minute discussion or recording. Pause after slide 2 for a prediction. On slide 4 ask which actor calculated the rate. Reveal the missing-data case only after collecting predictions.

## Live workshop · 90 minutes

- **0–20 min** Assign a user, model, host and tool owner. Give M1 and D1 only to the tool owner. Ask the host to fetch both records in a fixed order.
- **20–45 min** Let the model role request one check at a time. Run the normal example and compare the two transcripts.
- **45–65 min** Hide M1. Run the missing-data case and change the branch in pairs.
- **65–80 min** Limit the host to one execution. Count requests and results separately.
- **80–90 min** Collect handovers and ask which decisions must remain in application code.

## Answer key for the original code

| Run | Requests | Executions | End |
|---|---:|---:|---|
| Normal | 2 | 2 | Final answer |
| Missing | 1 | 1 | Unknown health |
| Limited | 2 | 1 | Host stops before reading D1 |

For the extension, request deployments only if metrics are unknown and deployments are absent. Return the unknown status on the following turn. With both flags the second request exceeds the budget.

**Example handover.** At 09:10 UTC checkout recorded 42 errors in 1,000 requests (M1), after the 08:55 deployment (D1). The cause is unknown, so compare error rates across versions before considering rollback.

Accept answers that separate the observed rate, the sequence of events and the unproven cause. A request alone never proves a tool ran.

**Bridge to session 04.** Ask what changes when a provider replaces the scripted chooser. Draw a boundary around message handling, tool dispatch and stop conditions. Then decide where to host that code.
