\# Nishanth Mahendran



\## 1. My Part



I worked on Issue #104, which configured the backend to use a shared MongoDB Atlas database through the MONGO\_URI environment variable. I also helped protect the database credentials by adding an .env.example placeholder and making sure the real .env file is ignored by Git. The application keeps a local MongoDB fallback so the system can still be used if Atlas or the internet is unavailable.



Issue: https://github.com/carissa-chen/hotel-package-tracker/issues/104



\## 2. My Code



My work was included in Pull Request #112.



Pull request: https://github.com/carissa-chen/hotel-package-tracker/pull/112



\## 3. My Tests



\### AC1: Uses the MongoDB environment configuration and reports a successful connection



This test checks that the backend includes the MongoDB environment configuration and reports a successful MongoDB connection.



!\[Before test](screenshots/nishanth\_mahendran\_test\_before.png)



!\[After test](screenshots/nishanth\_mahendran\_test\_after.png)



\### AC5: Protects the real connection string and provides placeholder credentials



This test checks that the real connection string is protected and that the repository provides placeholder credentials instead of a real password.



Both acceptance-criteria tests passed after the completed feature was restored.



\## 4. Full Suite



I ran the full test suite after restoring my completed feature. All 17 test suites passed, with 40 tests passing in total.



!\[Full test suite](screenshots/nishanth\_mahendran\_full\_suite.png)



\## 5. My Risk



\### R-NM-05: Connection string accidentally committed



This risk did not occur. The real connection string is kept in the local .env file, .env is ignored by Git, and .env.example contains only placeholder credentials. The final status is Closed.



\### R-NM-06: Atlas outage or internet failure



This risk did not occur during development. The local MongoDB fallback remains available if MongoDB Atlas or the internet becomes unavailable. The final status is Watching.



\## 6. AI Disclosure



I used AI to help organize my documentation, understand the assignment requirements, and review the wording of my tests. I reviewed the code and test results myself and confirmed that the final submission accurately describes my work.

