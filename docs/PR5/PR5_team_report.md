# PR5 Team Report

**Team:** Group 15
**Members:** Nishanth Mahendran, Travis Trinidad, Matthew Rohrer, David Martindale

---

## 1. Feature Scope

**Feature:** The backend stores package records in one shared MongoDB Atlas database, reached through a `MONGO_URI` value that stays out of the repository.

**User story:** As a front desk staff member, I want package records stored in one shared cloud database, so that every desk computer shows the same packages.

**Feature Issue:** [#11, REQ-10 Store in Database](https://github.com/carissa-chen/hotel-package-tracker/issues/11), labeled `feature` in PR4.

**Acceptance criteria.** Each one is answered yes or no.

1. With `MONGO_URI` set in `.env`, `npm start` prints "Connected to MongoDB".
2. `POST /api/packages` with a valid package returns HTTP 201, and the record appears in `GET /api/packages`.
3. A package logged from one computer appears in `GET /api/packages` on a second computer that uses the same connection string.
4. A record saved before the server stops is still returned after the server restarts.
5. No tracked file holds a real connection string: `.env` is listed in `.gitignore`, and `.env.example` holds only a placeholder.
6. `npm test` passes with no network connection.

**In Scope**

- One free-tier Atlas cluster, one database user, and network access for the four members (#103)
- Loading `MONGO_URI` from a `.env` file, with `.env` ignored by git and a `.env.example` in the repo (#104)
- A clear message and a non-zero exit code when the connection fails (#104)
- Keeping the local MongoDB fallback for when `MONGO_URI` is not set (#104)
- README setup steps and fixes for the two common connection failures (#105)
- Automated tests for the configuration, an `npm run check:db` script, and the manual two-computer test (#106)

**Out of Scope**

- Staff login and access control (#9, #74)
- The duplicate tracking number check (#73) and the room number field (#76)
- Any change to the `Package` schema or to the API routes
- Moving records from a teammate's local database into Atlas
- Hosting the backend or the front end online, and changing the API address that is hardcoded in `src/form.jsx`
- Backups, separate test and production databases, and paid Atlas tiers
- The open startup issues #63 and #66

Anything that is not on the In Scope list is a change request and goes through Section 3.

---

## 2. Top Risks

The full table is in [`risk_register.md`](risk_register.md). The top three by exposure:

1. **R-DM-01, late integration (exposure 1.5).** It ranks first on a 0.5 probability and a three-day cost. The four pieces depend on each other in order, and in PR4 seven pull requests merged in the last 25 minutes before the deadline. If that repeats, a three-day slip uses up everything between the last due date and Dec 10.
2. **R-DM-02, mocked tests hide a broken connection (exposure 1.2).** It has the highest probability. None of the 13 test files connects to a database, so a green CI run says nothing about whether the server can reach Atlas. The feature is the database connection, which is the one thing the suite cannot see.
3. **R-DM-03, one person holds the Atlas account (exposure 0.9).** The probability is lower, but the cost is three days because #104, #105, and #106 all wait on #103. One absent person would stop all four pieces.

---

## 3. Change Control

A change request is any work that is not on the In Scope list in Section 1. The member who wants the change opens a GitHub Issue with `[CR]` at the start of the title and states the change, the reason, and its cost in days. The four members decide in the team chat within one day by majority vote, and a tie rejects the change so that the Dec 10 date holds. If the team accepts it, the requester updates the scope lists and `risk_register.md` in the same pull request, with new risks added, the table sorted again, and the cutoff redrawn, and the issue goes on the board in Todo with one owner. If the team rejects it, the issue is closed with the reason.

---

## 4. Board Snapshot

The feature is split into four issues, #103 to #106. Each has one owner and all four are in Todo.

![Board](screenshots/board.png)

---

## 5. Build Plan

| Piece | Issue | Owner | Done by | Waits on |
|---|---|---|---|---|
| Atlas cluster, database user, network access, teammate invitations | [#103](https://github.com/carissa-chen/hotel-package-tracker/issues/103) | David Martindale | Dec 4 | Nothing |
| Load `MONGO_URI` from `.env`, ignore `.env`, add `.env.example`, fail clearly on a bad connection | [#104](https://github.com/carissa-chen/hotel-package-tracker/issues/104) | Nishanth Mahendran | Dec 6 | #103 |
| README setup steps and connection fixes | [#105](https://github.com/carissa-chen/hotel-package-tracker/issues/105) | Matthew Rohrer | Dec 8 | #104 |
| Configuration tests, `npm run check:db`, manual two-computer test case | [#106](https://github.com/carissa-chen/hotel-package-tracker/issues/106) | Travis Trinidad | Dec 8 | #104 |

On Dec 9, David and Travis run acceptance criteria 1 to 6 on two computers and record each result as yes or no. Dec 10 is for fixes found in that run, and the feature is complete on `main` by the end of that day.
