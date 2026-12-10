# Matthew Rohrer

**Team:** Group 15
**Branch:** `matthew-rohrer-general`
**Feature piece I build:** the Atlas cluster, database user, and network access ([#103][i103])

Exposure = Probability x Cost (days). Impact: 1 Catastrophic, 2 Critical, 3 Marginal, 4 Negligible.

---

## My risks

| ID      | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure |
|---------|---|---|---|---|---|---|
| R-MR-03 | Given that I am the only member with access to the Atlas account and the other three pieces need the cluster to exist, then there is concern that the team is blocked if I am unavailable or the cluster is set up late. | Project | 0.3 | 2 Critical | 3 | 0.9 |
| R-MR-04 | Given that Atlas accepts connections only from IP addresses on its access list and the team works from campus Wi-Fi and four home networks, then there is concern that a teammate or the demo computer is refused on the day it matters. | Technical | 0.5 | 2 Critical | 1 | 0.5 |

R-MR-03 is a people risk, only one member has access to a crucial part of the project.

The team cutoff sits under R-MR-04.

---

## RMMM for the risks I own

### R-MR-03: one person holds the Atlas account

- **Owner:** Matthew Rohrer
- **Response:** Mitigate
- **Mitigation:** By Dec 4 David creates the cluster and invite all three teammates to the Atlas project, with Nish as a second Project Owner. The connection string goes to the team in a private message, never into the repo.
- **Monitoring (trigger):** [#103][i103] is still in Todo at the end of Dec 4, or a teammate reports on Dec 5 that they cannot open the Atlas project.
- **Management:** Nish creates a cluster under his own account and shares that connection string. The code needs no change, because only the value of `MONGO_URI` differs. Until a cluster exists, the others build against the local fallback.
- **Status:** Open

### R-MR-04: IP access list refuses a connection

- **Owner:** Matthew Rohrer
- **Response:** Mitigate
- **Mitigation:** David adds each teammate's home IP address to the access list when they join, and the campus network before the demo. The README piece ([#105][i105]) includes the fix for a refused connection.
- **Monitoring (trigger):** `npm start` or `check:db` fails with a network or timeout error from a location that has not connected before.
- **Management:** Open the access list to all addresses for the demo window and close it afterward. The database holds only test records and still needs the password. If that also fails, use the local fallback.
- **Status:** Open

---

## AI disclosure

I used Claude (Anthropic) for this sprint.

- Claude drafted this file, `risk_register.md`, and the team report from the repository and the PR4 merge history.
- Claude filed issues #103 to #106 on GitHub after David approved the four pieces and their owners.
- David chose the feature, reviewed each risk and its numbers, and is responsible for the plans above.

[i103]: https://github.com/carissa-chen/hotel-package-tracker/issues/103
[i104]: https://github.com/carissa-chen/hotel-package-tracker/issues/104
[i105]: https://github.com/carissa-chen/hotel-package-tracker/issues/105
[i106]: https://github.com/carissa-chen/hotel-package-tracker/issues/106
