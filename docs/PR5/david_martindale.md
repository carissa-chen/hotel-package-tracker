# David Martindale

**Team:** Group 15
**Branch:** `david`
**Feature piece I build:** the Atlas cluster, database user, and network access ([#103][i103])

Exposure = Probability x Cost (days). Impact: 1 Catastrophic, 2 Critical, 3 Marginal, 4 Negligible.

---

## My risks

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure |
|---|---|---|---|---|---|---|
| R-DM-01 | Given that seven pull requests (#96 to #102) merged in the last 25 minutes before the PR4 deadline and none of them has a recorded review, then there is concern that the four feature pieces arrive on Dec 9 and 10 and are joined with no time to test them together. | Project | 0.5 | 2 Critical | 3 | 1.5 |
| R-DM-02 | Given that the inherited tests mock the `Package` model and CI never connects to a database, then there is concern that a broken Atlas connection passes every automated check and is found only at the demo. | Technical | 0.6 | 2 Critical | 2 | 1.2 |

R-DM-01 and R-DM-03 are people risks. R-DM-02 comes from the code we inherited: `tests/package.test.js` mocks the model, and the workflow in `.github/workflows` runs `npm test` with no database.

The team cutoff sits under R-DM-04. I own the four risks above it, and their plans follow.

---

## RMMM for the risks I own

### R-DM-01: late integration

- **Owner:** David Martindale
- **Response:** Mitigate
- **Mitigation:** Each piece has its own issue and due date: [#103][i103] on Dec 4, [#104][i104] on Dec 6, [#105][i105] and [#106][i106] on Dec 8. That leaves Dec 9 for the two-computer check. No pull request merges without one teammate's approval. I post the board state in the team chat on Dec 4, 6, and 8.
- **Monitoring (trigger):** An issue is still in Todo one day after its due date, or a pull request merges with no approval.
- **Management:** The owner of the late piece pairs with me that day. If #105 or #106 is still open on Dec 9, the team cuts it to the smallest version that meets the acceptance criteria and records the cut as a change request.
- **Status:** Open

### R-DM-02: mocked tests hide a broken connection

- **Owner:** David Martindale
- **Response:** Mitigate
- **Mitigation:** [#106][i106] adds `npm run check:db`, a script that connects to the configured database and reports the result. I run it against Atlas before I approve any pull request that touches `server.js` or the `.env` loading, and again on the morning of the demo.
- **Monitoring (trigger):** `check:db` fails, or a pull request changes `server.js` with no `check:db` result in its description.
- **Management:** Revert `main` to the last commit where `check:db` passed and demo from that commit. If Atlas itself is down, run the demo on the local MongoDB fallback and say so.
- **Status:** Open

## Risks below the cutoff

- **R-DM-05:** Mitigate at low cost. [#104][i104] adds `.env` to `.gitignore` before anyone receives the connection string. Trigger: a tracked file or a commit contains a connection string with a password. Status: Watching.
- **R-DM-06:** Accept. The server keeps the local MongoDB fallback, so a desk can still run without Atlas. Trigger: an Atlas outage during a work session. Status: Watching.


[i103]: https://github.com/carissa-chen/hotel-package-tracker/issues/103
[i104]: https://github.com/carissa-chen/hotel-package-tracker/issues/104
[i105]: https://github.com/carissa-chen/hotel-package-tracker/issues/105
[i106]: https://github.com/carissa-chen/hotel-package-tracker/issues/106
