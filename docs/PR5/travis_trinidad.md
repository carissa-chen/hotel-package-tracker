# Travis Trinidad

**Team:** Group 15
**Branch:** `travis`
**Feature piece I build:** automated tests for the database configuration ([#106](https://github.com/carissa-chen/hotel-package-tracker/issues/106))

Exposure = Probability x Cost (days). Impact: 1 Catastrophic, 2 Critical, 3 Marginal, 4 Negligible.

---

## My risks

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure |
|---|---|---|---|---|---|---|
| R-TT-07 | Given that the inherited `server.js` connects to the database and starts listening as soon as the file is loaded, and now exits the process when the connection fails, then there is concern that a Jest test cannot load it without opening a real connection or ending the test run, so the configuration tests for #106 need a change to `server.js` first. | Technical | 0.6 | 3 Marginal | 0.5 | 0.3 |
| R-TT-08 | Given that all four members read and write the same Atlas database while they develop and test, then there is concern that test records pile up or one member deletes records that another member needs for the demo. | Project | 0.3 | 3 Marginal | 0.5 | 0.15 |

R-TT-07 comes from the code we inherited: `server.js` calls `startServer()` at the bottom of the file and exports nothing.

Both risks fall below the team cutoff, so they have a short plan and no full RMMM.

---

## Plans for my risks

- **R-TT-07:** Mitigate. I move the choice of connection string into a small function that `server.js` exports, and test that function. `server.js` starts the server only when it is run directly. Trigger: a test that loads `server.js` opens a connection or ends the Jest run. Owner: Travis Trinidad. Status: Open.
- **R-TT-08:** Accept. Test records use a tracking number that starts with `TEST-` so anyone can tell them apart, and nobody deletes records in the week of the demo without asking in the team chat. Trigger: a record needed for the demo is missing from the `packages` collection. Owner: Travis Trinidad. Status: Watching.

---

## AI disclosure

- Claude (Anthropic) drafted these two risks and their numbers at David Martindale's request.
- I reviewed the wording and the estimates and am responsible for them.