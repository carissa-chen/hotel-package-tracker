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
| R-DM-03 | Given that I am the only member with access to the Atlas account and the other three pieces need the cluster to exist, then there is concern that the team is blocked if I am unavailable or the cluster is set up late. | Project | 0.3 | 2 Critical | 3 | 0.9 |
| R-DM-04 | Given that Atlas accepts connections only from IP addresses on its access list and the team works from campus Wi-Fi and four home networks, then there is concern that a teammate or the demo computer is refused on the day it matters. | Technical | 0.5 | 2 Critical | 1 | 0.5 |
| R-DM-05 | Given that the connection string holds the database password and four people will paste it into a local `.env` file beside a public repository, then there is concern that it is committed, which forces a new password for everyone and a cleanup of the git history. | Technical | 0.3 | 2 Critical | 1.5 | 0.45 |
| R-DM-06 | Given that the feature makes the front desk depend on an internet connection and an outside service, then there is concern that staff cannot log or look up packages during an outage, which the local database did not have. | Business | 0.2 | 2 Critical | 1 | 0.2 |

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

### R-DM-03: one person holds the Atlas account

- **Owner:** David Martindale
- **Response:** Mitigate
- **Mitigation:** By Dec 4 I create the cluster and invite all three teammates to the Atlas project, with Nishanth as a second Project Owner. The connection string goes to the team in a private message, never into the repo.
- **Monitoring (trigger):** [#103][i103] is still in Todo at the end of Dec 4, or a teammate reports on Dec 5 that they cannot open the Atlas project.
- **Management:** Nishanth creates a cluster under his own account and shares that connection string. The code needs no change, because only the value of `MONGO_URI` differs. Until a cluster exists, the others build against the local fallback.
- **Status:** Open

### R-DM-04: IP access list refuses a connection

- **Owner:** David Martindale
- **Response:** Mitigate
- **Mitigation:** I add each teammate's home IP address to the access list when they join, and the campus network before the demo. The README piece ([#105][i105]) includes the fix for a refused connection.
- **Monitoring (trigger):** `npm start` or `check:db` fails with a network or timeout error from a location that has not connected before.
- **Management:** Open the access list to all addresses for the demo window and close it afterward. The database holds only test records and still needs the password. If that also fails, use the local fallback.
- **Status:** Open

---

## Risks below the cutoff

- **R-DM-05:** Mitigate at low cost. [#104][i104] adds `.env` to `.gitignore` before anyone receives the connection string. Trigger: a tracked file or a commit contains a connection string with a password. Status: Watching.
- **R-DM-06:** Accept. The server keeps the local MongoDB fallback, so a desk can still run without Atlas. Trigger: an Atlas outage during a work session. Status: Watching.

---

## AI disclosure

I used Claude (Anthropic) for this sprint.

- Claude drafted this file, `risk_register.md`, and the team report from the repository and the PR4 merge history.
- Claude filed issues #103 to #106 on GitHub after I approved the four pieces and their owners.
- I chose the feature, reviewed each risk and its numbers, and am responsible for the plans above.

[i103]: https://github.com/carissa-chen/hotel-package-tracker/issues/103
[i104]: https://github.com/carissa-chen/hotel-package-tracker/issues/104
[i105]: https://github.com/carissa-chen/hotel-package-tracker/issues/105
[i106]: https://github.com/carissa-chen/hotel-package-tracker/issues/106
