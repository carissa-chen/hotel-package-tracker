# Test Cases: [Travis T.]

**Team number:** [15]
**My area:** Data Models & Stubs

<!--
HOW TO USE THIS FILE
1. Copy this file. Name the copy with your first name and last initial, like  maria-g.md
2. Leave TEMPLATE.md untouched for your teammates.
3. If a Part 6 test belongs to your area, upgrade it first and put it in the first block.
   Write at least 4 test cases using at least 3 test types. Include 1 Acceptance test that traces to your Stakeholder Goal.
   Run every test on the inherited system. Every Fail gets a GitHub Issue.
4. Copy the block between the lines for each new test case.
5. Test IDs: use your initials plus a number, like  MG-01, MG-02. This keeps IDs unique across your team.
   "Traces to" must name one of YOUR requirement IDs, like REQ-MG-02.
6. See docs/TESTING_FIELD_GUIDE.md for the sample test case TC-00.
-->

---

**Test ID:** TT-01
**From Part 6:** new
**Written by:** Travis Trinidad  
**Title:** The PackageInfo creates an object with the required package information fields 
**Traces to:** REQ-TT-01
**Test type:** Unit 
**Preconditions:** The "src/PackageInfo.js" file is available, and the "PackageInfo" class can be imported into a test.
**Test data:**
First name: Jane
Last name: Doe
Tracking number: TRK123456
Delivery date: 2026-11-11
Delivery time: 3:00 PM
Status: Logged

**Steps:**
1. Load the "PackageInfo" class from "src/PackageInfo.js".
2. Create a new "PackageInfo" object using the test data: Jane Doe, tracking number "TRK123456", delivery date "2026-11-11", delivery time "3:00 PM", and status "Logged".
3. Check whether the object stores the correct values in "firstName", "lastName", "trackingNo", "deliveryDate", "deliveryTime", and "status".

**Expected result:**
The "PackageInfo" object is created successfully, and its six fields contain the correct values:

- "firstName" is "Jane"
- "lastName" is "Doe"
- "trackingNo" is "TRK123456"
- "deliveryDate" is "2026-11-11"
- "deliveryTime" is "3:00 PM"
- "status" is "Logged"
**Actual result:** The "PackageInfo" object was created successfully and all six fields stored the expected values.
**Status:** Pass
**Severity:** N/A
**V or V:** N/A
**GitHub Issue:** N/A

---

**Test ID:** TT-02
**From Part 6:** New
**Written by:** Travis Trinidad
**Title:** PickupRecord creates a pickup record with signature data and pickup time
**Traces to:** REQ-TT-02
**Test type:** Unit
**Preconditions:** The "src/PickupRecord.js" file is available, and the "PickupRecord" class can be imported into a test.
**Test data:**
- Signature data: Jane Doe signature
- Pickup time: 2026-11-11 3:00 PM

**Steps:**
1. Load the "PickupRecord" class from "src/PickupRecord.js".
2. Create a new "PickupRecord" object using the signature data and pickup time.
3. Call "captureSignature("Jane Doe signature")".
4. Check whether the pickup record stores the signature data and pickup time.

**Expected result:** The "PickupRecord" object is created successfully, and it stores the signature data "Jane Doe signature" and the pickup time "2026-11-11 3:00 PM". The "captureSignature()" method updates the record with the provided signature data and pickup time.

**Actual result:** The test failed because "pickupRecord.signatureData" returned "undefined" instead of "Jane Doe signature". The test stopped at this assertion, so the pickup time could not be verified. The "captureSignature()" method is unfinished, and the signature data is stored in a private field that cannot be accessed by the test.
**Status:** Fail
**Severity:** Major
**V or V:** Verification
**GitHub Issue:** #83

---

**Test ID:** TT-03
**From Part 6:** New
**Written by:** Travis Trinidad
**Title:** scanResult rejects an empty scanned text value
**Traces to:** REQ-TT-03
**Test type:** Boundary Value
**Preconditions:** The "src/scanResult.js" file is available, and the "scanResult" class can be imported into a test.
**Test data:**
- Raw scanned text: """" (empty text)

**Steps:**
1. Load the "scanResult" class from "src/scanResult.js".
2. Create a new "scanResult" object.
3. Pass an empty string into "parseText("")".
4. Call "isValid()" to check whether the scan result is valid.

**Expected result:** The "scanResult" object should reject the empty scanned text. The first name, last name, and tracking number should remain empty, and "isValid()" should return "false".

**Actual result:** The scan result fields remained empty after passing an empty string to "parseText("")". However, "isValid()" returned "undefined" instead of "false".

**Status:** Fail
**Severity:** Major
**V or V:** Verification
**GitHub Issue:** #84

---

**Test ID:** TT-04
**From Part 6:** New
**Written by:** Travis Trinidad
**Title:** Front desk staff can retrieve complete package information
**Traces to:** G-TT-01; NFR-TT-01
**Test type:** Acceptance
**Preconditions:** The "src/PackageInfo.js" file is available, and the "PackageInfo" class can be imported into a test.
**Test data:**
- First name: Jane
- Last name: Doe
- Tracking number: TRK123456
- Delivery date: 2026-11-11
- Delivery time: 3:00 PM
- Status: Logged

**Steps:**
1. Create a "PackageInfo" object using the package information provided by the front desk staff member.
2. Request the complete package information by calling "getDetails()".
3. Check whether the returned information includes the correct guest name, tracking number, delivery date, delivery time, and status.

**Expected result:** The system returns the complete package information accurately, including Jane Doe’s name, tracking number "TRK123456", delivery date "2026-11-11", delivery time "3:00 PM", and status "Logged".

**Actual result:** The `PackageInfo` object was created, but `getDetails()` returned `undefined` instead of returning the package’s complete information.

**Status:** Fail
**Severity:** Major
**V or V:** Validation
**GitHub Issue:** #85

---

**Test ID:** TT-08
**From Part 6:** New
**Written by:** Travis Trinidad
**Title:** A package logged on one computer appears on a second computer that uses the same Atlas database
**Traces to:** PR5 acceptance criterion 3; REQ-10 Store in Database ([#11](https://github.com/carissa-chen/hotel-package-tracker/issues/11)); Issue [#106](https://github.com/carissa-chen/hotel-package-tracker/issues/106)
**Test type:** System (manual)
**Preconditions:**
- Two computers, A and B, each with the repository cloned and `npm install` run.
- Each computer has a `.env` file whose `MONGO_URI` points to the team's Atlas cluster. Both use the same connection string.
- Each computer's current IP address is on the Atlas Network Access list.
- On each computer, `npm run check:db` prints "✅ Connected".

**Test data:**
- Guest first name: Test
- Guest last name: TwoComputer
- Tracking number: TEST-TT08-001 (the `TEST-` prefix marks it as a test record, per risk R-TT-08)
- Carrier: UPS

**Steps:**
1. On computer A, run `npm start` in one terminal and `npm run dev` in a second terminal.
2. On computer A, open the address Vite prints, fill in the Log a Package form with the test data, and click Submit.
3. On computer A, confirm the alert says "Package logged successfully!".
4. On computer B, run `npm start`. Do not log anything on computer B.
5. On computer B, open http://127.0.0.1:5000/api/packages in a browser and search the page for `TEST-TT08-001`.

**Expected result:** Computer B's `GET /api/packages` response contains one record with tracking number `TEST-TT08-001`, guest name "Test TwoComputer", carrier "UPS", and status "Logged". The record came from computer A through the shared Atlas database.
**Actual result:** Not run yet. Fill in after the two-computer run.
**Status:**
**Severity:** (Fail only)
**V or V:** (Fail only)
**GitHub Issue:** (Fail only)

---
