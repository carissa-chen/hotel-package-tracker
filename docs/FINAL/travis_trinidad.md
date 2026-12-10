# Travis Trinidad, Team 15

## 1. My Part

I built the automated tests for the database configuration, Issue [#106](https://github.com/carissa-chen/hotel-package-tracker/issues/106), the fourth piece of the team's shared MongoDB Atlas feature ([#11](https://github.com/carissa-chen/hotel-package-tracker/issues/11)). To make the tests possible, I changed `server.js` so it starts only when run with `npm start`, and moved the choice of database into a function the tests can call. A failed connection now prints the reason and what to check, hides the password, and exits with code 1. I also added `npm run check:db`, which tests the Atlas connection outside of `npm test`, and wrote the manual two-computer test case TT-08.

## 2. My Code

- [PR #118](https://github.com/carissa-chen/hotel-package-tracker/pull/118): failing tests first, then the `server.js` change, `npm run check:db`, README note, and test case TT-08. Merged Dec 9.
- [PR #___](https://github.com/carissa-chen/hotel-package-tracker/pulls): fixes from the Copilot review of #118. A password with an unescaped `@`, or a connection string with no `mongodb://`, could show part of the password in the error message. Adds 5 more tests, and closes risk R-TT-07 in the register.

## 3. My Tests

Each test is named with the PR5 acceptance criterion it checks. None of them use the network or a real database.

| Test file | Acceptance criterion | What it checks |
|---|---|---|
| [`tests/travis-tt-05.test.js`](https://github.com/carissa-chen/hotel-package-tracker/blob/main/tests/travis-tt-05.test.js) | AC1: with `MONGO_URI` set in `.env`, `npm start` prints "Connected to MongoDB" | The server connects to `MONGO_URI` when it is set, uses the local database when it is missing or blank, and prints "Connected to MongoDB" |
| [`tests/travis-tt-06.test.js`](https://github.com/carissa-chen/hotel-package-tracker/blob/main/tests/travis-tt-06.test.js) | AC6: `npm test` passes with no network connection | Loading `server.js` in a test does not connect to a database or end the test run (the trigger for risk R-TT-07) |
| [`tests/travis-tt-07.test.js`](https://github.com/carissa-chen/hotel-package-tracker/blob/main/tests/travis-tt-07.test.js) | AC1, failure path: a bad `MONGO_URI` must not print "Connected to MongoDB" | A failed connection exits with code 1, never starts the server, prints the reason and what to check, and never prints the password |
| [TT-08 in `docs/testing/test-cases/travis-t.md`](https://github.com/carissa-chen/hotel-package-tracker/blob/main/docs/testing/test-cases/travis-t.md) | AC3: a package logged on one computer appears on a second computer | Manual test case. Result: see the test case file |

**Before.** All 9 tests failed against the inherited `server.js`, which exported nothing and connected to the database as soon as it was loaded.

![Tests failing before my change](screenshots/travis_trinidad_test_before.png)

**After.** All 9 tests passed after the change in PR #118. The 5 tests added in the follow-up PR also pass, for 14 in total.

![Tests passing after my change](screenshots/travis_trinidad_test_after.png)

## 4. Full Suite

`npm test` on `main` after my pull requests merged: 16 test suites and 38 tests, all passing.

![Full test suite on main](screenshots/travis_trinidad_full_suite.png)

No tests are failing.

## 5. My Risk

**R-TT-07: Closed.** The trigger fired. The inherited `server.js` connected to the database and called `process.exit` as soon as a test loaded it. My TT-06 "before" run shows this. I did what my PR5 plan said: `server.js` now exports `getMongoUri` and `startServer` and starts only when run directly. TT-06 now passes, and the full suite runs without a network connection.

**R-TT-08: Watching.** The trigger, a demo record missing from the `packages` collection, has not fired. On Dec 9 the shared database held the same 6 records it had on Dec 3. The mitigation was only partly followed. None of the 6 records uses the `TEST-` prefix, and three are copies of the same tracking number, so the test data is hard to tell apart from demo data. The risk stays open until the Dec 10 demo. Before the demo, the team should agree in the chat on which records to keep.

## 6. AI Disclosure

I used Claude (Anthropic) in Claude Code to help build, test, and document Issue #106. It wrote the first drafts of the tests, the `server.js` change, the `check:db` script, test case TT-08, the fixes for the Copilot review, and this file. Claude also made the commit that added the failing tests. I made every other commit, ran the tests and took the screenshots myself, reviewed every change, and am responsible for the work. GitHub Copilot's automated review of PR #118 found the password-masking problem that the follow-up PR fixes.
