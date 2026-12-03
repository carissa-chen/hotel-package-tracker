# Risk Register

**Team:** Group 15
**Feature:** Shared cloud database on MongoDB Atlas ([#11](https://github.com/carissa-chen/hotel-package-tracker/issues/11))

Exposure = Probability x Cost (days). Impact: 1 Catastrophic, 2 Critical, 3 Marginal, 4 Negligible. Rows are sorted by exposure, highest first. The ID prefix names the member whose file holds the risk: DM is David Martindale; NM is Nishanth Mahendran.

| ID         | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner              | Status |
|------------|---|---|---|---|---|---|---|---|--------------------|---|
| R-DM-01    | Given that seven pull requests (#96 to #102) merged in the last 25 minutes before the PR4 deadline and none of them has a recorded review, then there is concern that the four feature pieces arrive on Dec 9 and 10 and are joined with no time to test them together. | Project | 0.5 | 2 | 3 | 1.5 | Mitigate | An issue is still in Todo one day after its due date, or a pull request merges with no approval | David Martindale   | Open |
| R-DM-02    | Given that the inherited tests mock the `Package` model and CI never connects to a database, then there is concern that a broken Atlas connection passes every automated check and is found only at the demo. | Technical | 0.6 | 2 | 2 | 1.2 | Mitigate | `npm run check:db` fails, or a pull request changes `server.js` with no `check:db` result | David Martindale   | Open |
| R-DM-03    | Given that David is the only member with access to the Atlas account and the other three pieces need the cluster to exist, then there is concern that the team is blocked if he is unavailable or the cluster is set up late. | Project | 0.3 | 2 | 3 | 0.9 | Mitigate | #103 is still in Todo at the end of Dec 4, or a teammate cannot open the Atlas project on Dec 5 | David Martindale   | Open |
| R-DM-04    | Given that Atlas accepts connections only from IP addresses on its access list and the team works from campus Wi-Fi and four home networks, then there is concern that a teammate or the demo computer is refused on the day it matters. | Technical | 0.5 | 2 | 1 | 0.5 | Mitigate | `npm start` or `check:db` fails with a network or timeout error from a new location | David Martindale   | Open |
| **CUTOFF** | **Every risk above this row has a full RMMM plan in its owner's file.** | | | | | | | |                    | |
| R-NM-05    | Given that the connection string holds the database password and four people will paste it into a local `.env` file beside a public repository, then there is concern that it is committed, which forces a new password for everyone and a cleanup of the git history. | Technical | 0.3 | 2 | 1.5 | 0.45 | Mitigate | A tracked file or a commit contains a connection string with a password | Nishanth Mahendran | Watching |
| R-NM-06    | Given that the feature makes the front desk depend on an internet connection and an outside service, then there is concern that staff cannot log or look up packages during an outage, which the local database did not have. | Business | 0.2 | 2 | 1 | 0.2 | Accept | An Atlas outage during a work session | Nishanth Mahendran | Watching |
