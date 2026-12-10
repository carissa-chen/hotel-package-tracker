# Hotel Packing Tracker

Hotel Packing Tracker is a mobile application designed to help hotel front desk staff log, organize, track, and retrieve packages delivered for hotel guests.

## Contributors
- Zachary Soriano - Problem Framer
- Carissa Chen - Solution Framer
- Mehla Abebe - Front End and Experience
- Julian Saquic - Back end and Verification 

## About

Hotels often receive packages for many different guests and rooms. Some hotels still use handwritten logs, which can lead to incorrect entries, lost records, misplaced packages, and difficulty locating deliveries.

Hotel Packing Tracker replaces handwritten package logs with a digital system that makes package management faster and more reliable.

## Features

* Log incoming guest packages
* Store guest names and room numbers
* Record tracking numbers, delivery dates, and times
* Scan package labels using a device camera
* Search packages by guest name, room number, delivery date, or tracking number
* Sort package records
* Update package information
* Collect confirmation signatures during pickup
* Mark packages as retrieved
* Require employee login
* Store package records in a database

## How It Works

1. A package arrives at the hotel.
2. A staff member logs the package in the app.
3. Package information can be entered manually or scanned from the shipping label.
4. The package is assigned to the correct guest and room and stored for pickup.
5. Staff can search for the package when the guest arrives.
6. The guest signs to confirm that they received the package.
7. The package is marked as retrieved.

## Intended Users

* Hotel front desk employees
* Hotel staff responsible for packages
* Hotel guests receiving deliveries

## Technology

The final technology stack is still under consideration.

### Current Stack

- **Frontend:** JavaScript, React, Vite, and CSS
- **Backend:** Node.js and Express
- **Database:** MongoDB with Mongoose
- **Testing:** Jest and Supertest
- **Version control and CI:** GitHub and GitHub Actions

### Planned Technologies

* Mobile application
* Relational database
* Camera/OCR label scanning
* User authentication
* Cloud hosting
* GitHub for version control
* CI/CD deployment pipeline

## Project Structure

```text
hotel-package-tracker/
├── src/                 # React frontend and supporting code
├── models/              # Mongoose package model
├── routes/              # Express package routes
├── tests/               # Automated API tests
├── docs/                # Project diagrams and documentation
├── .github/workflows/   # GitHub Actions test workflow
├── app.js               # Express app configuration
├── server.js            # MongoDB connection and backend server
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies and npm scripts
└── README.md
```

> The project structure may change as development continues.

## Installation and setup

These steps work on Windows, macOS, and Linux. Follow them in order.

### What you need

- **Node.js 22 or newer**, which includes npm. Check with `node -v`.
- **Git**, to clone the repository.
- **A MongoDB database**, one of these:
  - The team's MongoDB Atlas cluster. Ask a team member for a database username and password, and ask them to add your IP address to the Atlas network access list.
  - MongoDB installed and running on your own computer.

### 1. Clone and install

```bash
git clone https://github.com/carissa-chen/hotel-package-tracker.git
cd hotel-package-tracker
npm install
```

### 2. Set the database connection

The backend reads its database connection string from a file named `.env` in the project folder. This file is not in the repository because it holds a password, and `.gitignore` keeps it out of commits. Make your own copy from the template:

```bash
cp .env.example .env      # macOS, Linux, or Git Bash
copy .env.example .env    # Windows PowerShell or Command Prompt
```

Open `.env` and replace `<db_username>` and `<db_password>` with your Atlas database user. The file holds one line, and that line must start with `MONGO_URI=`.

To use MongoDB on your own computer instead, set the line to `MONGO_URI=mongodb://localhost:27017/hotel-tracker`. If there is no `.env` file, the backend uses this local address.

Do not commit `.env`, and do not paste the real connection string into code, issues, or screenshots.

Atlas accepts connections only from IP addresses on its access list. When you change networks (home, campus, or a phone hotspot), add the new IP address in Atlas under **Network Access** before you start the backend.

### 3. Start the backend (terminal 1)

```bash
npm start
```

It worked if you see both of these lines:

```text
✅ Connected to MongoDB
🚀 Server running on http://127.0.0.1:5000
```

Leave this terminal open. The backend must keep running while you use the app.

If you see `❌ Database connection error:` instead, the server stops. Check that:

- `.env` exists in the project folder, its line starts with `MONGO_URI=`, and the username and password are correct.
- Your current IP address is on the Atlas network access list. A timeout or "server selection" error usually means it is not.
- Port 5000 is free. The front end expects the backend on port 5000. On macOS, AirPlay Receiver uses port 5000. If you see `EADDRINUSE`, turn off AirPlay Receiver in System Settings.

To test only the database connection, without starting the server, run:

```bash
npm run check:db
```

It prints `✅ Connected.` and the number of saved packages, or the same error message and checklist as above. The password in the printed address is always shown as `****`. This check needs the network, so `npm test` and GitHub Actions do not run it.

### 4. Start the front end (terminal 2)

Open a second terminal in the same project folder and run:

```bash
npm run dev
```

Open the address Vite prints, usually http://localhost:5173.

### 5. Check that a package saves

The database starts empty. There is no seed data and no login.

Use made-up test data only. The package API does not require a login yet, so anyone who can reach the backend can read every record. See `docs/PR5/risk_register.md`.

1. Fill in the **Log a Package** form with test values and click **Submit**.
2. "Package logged successfully!" means the record was saved. "Could not save package:" followed by a reason means it was not.
3. To see every saved record, open http://127.0.0.1:5000/api/packages in a browser. Your test package should be in the list.


## Usage

Once completed, hotel employees will log in to the application and use the main package management screen to:

* Add packages
* Search packages
* Update package information
* Record pickups
* View package status

## Testing

The project will include testing for important functions such as:

* Package creation
* Guest and room assignment
* Package searching
* Package sorting
* Label scanning
* Package updates
* Signature collection
* Package retrieval
* User authentication

The project uses Jest and Supertest for automated API tests. The current tests check that the package endpoint:

- Creates a package when given valid input
- Returns an error when required information is missing

The package model is mocked in these tests, so they do not test a live MongoDB connection.

Run the tests with:

```bash
npm test
```
GitHub Actions also runs the tests on pushes and pull requests to `main`.

## How to run the tests

The tests need Node.js and nothing else. They do not use MongoDB, because each test either mocks the package model or tests a class directly.

1. Install Node.js 22 or newer. Check with `node -v`.
2. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/carissa-chen/hotel-package-tracker.git
   cd hotel-package-tracker
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Run every test:

   ```bash
   npm test
   ```

5. Read the summary at the bottom. Every file should show `PASS`, and the last lines should report 0 failed test suites and 0 failed tests.

To run one test file, name it:

```bash
npx jest tests/david-dm-03.test.js
```

To run tests by name, give part of the name:

```bash
npx jest -t "DM-04"
```

All test files are in the `tests/` folder and end in `.test.js`. GitHub Actions runs `npm test` on every push and pull request to `main`.

## Project Status

**Currently in development.**

The running app supports package logging. Features described as planned have not yet been added to the running app.


## How to run

See [Installation and setup](#installation-and-setup). In short, after the one-time setup:

1. Terminal 1: `npm start` (backend, port 5000). Wait for `✅ Connected to MongoDB`.
2. Terminal 2: `npm run dev` (front end, port 5173).

## Future Improvements

Possible future improvements include:

* Guest package notifications
* Shipping carrier integrations
* Hotel management system integrations
* Package storage location tracking
* Administrative dashboards
* Package history and reporting

## License

A license has not yet been decided on.
