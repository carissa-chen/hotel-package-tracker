# 1
Because the risks I own are related to single points of failure (R-MR-03, only one person holds the Atlas account) and the possibility of the IP address of our demo computer being rejected on the live demo day (R-MR-04, IP access list refuses a connection), there was not anything I needed to build inside the codebase to handle these risks.

To mitigate these risks, for R-MR-03, David invited all three teammates to the cluster after creation, and Nish was added as a second project owner. For R-MR-04, David added each teammate's IP addresses to the whitelist as they joined the cluster, as well as the campus network's IP.
https://github.com/carissa-chen/hotel-package-tracker/issues/103

# 2
No merged PRs required for these risks.
https://github.com/carissa-chen/hotel-package-tracker/issues/103

# 3
R-MR-03 is a single point of failure risk, so there is no test for it.
R-MR-04 can be tested manually by attempting to run the program with a non-whitelisted IP, then a whitelisted IP, to ensure that 'npm start' or 'check:db' fail with a network or timeout error when connecting with unapproved IP addresses.

**On a non-whitelisted IP (personal smartphone hotspot):**
![before](screenshots/matthew_rohrer_test_before.png)

**On a whitelisted IP (home desktop computer):**
![after](screenshots/matthew_rohrer_test_after.png)

# 4
**Full suite test:**
![full suite](screenshots/matthew_rohrer_full_suite.png)

# 5
The risk IDs I was in charge of we're R-MR-03 and R-MR-04. Because these risks and their triggers were identified during their building processes, their triggers did not fire later on.

Our team handled these two risks with mitigation; for R-MR-03, David invited all three teammates to the cluster, and Nish was added as a second project owner.
For R-MR-04, each teammates IP address was whitelisted as they joined the cluster, and we later added the campus network's IP for demo day.

# 6

**AI Disclosure Notice**

- Claude was used by me to clarify what kind of tests would be relevant to these risks.