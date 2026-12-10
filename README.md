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

## Installation and setup

These steps run the whole app on your own computer, with the database on your computer too. You do not need a MongoDB account, a password, or a `.env` file. They work on Windows, macOS, and Linux. Follow them in order.

### What you need

- **Node.js 22 or newer**, which includes npm. Download it from https://nodejs.org. Check with `node -v`.
- **Git**, to download the repository. Download it from https://git-scm.com.
- **MongoDB Community Server**, the free database the app saves packages in. Step 2 shows how to install it.

### 1. Clone and install

```bash
git clone https://github.com/carissa-chen/hotel-package-tracker.git
cd hotel-package-tracker
npm install
```

### 2. Install and start MongoDB on your computer

The backend saves packages in a local MongoDB database at `mongodb://localhost:27017/hotel-tracker`. You install MongoDB once. Pick the line for your system:

- **Windows:** download the MSI installer from https://www.mongodb.com/try/download/community and run it. Choose **Complete**, and leave **Install MongoD as a Service** checked. MongoDB then starts by itself every time the computer turns on.
- **macOS** (with Homebrew):

  ```bash
  brew tap mongodb/brew
  brew install mongodb-community
  brew services start mongodb-community
  ```

- **Linux:** follow the guide for your distribution at https://www.mongodb.com/docs/manual/administration/install-on-linux/, then start it with `sudo systemctl start mongod`.
- **Docker** (any system, if you already use Docker):

  ```bash
  docker run -d --name hotel-mongo -p 27017:27017 mongo
  ```

  After a restart, start it again with `docker start hotel-mongo`.

You do not need to create the `hotel-tracker` database. MongoDB creates it the first time a package is saved.

**Do not create a `.env` file for this setup.** With no `.env` file, the backend uses the local database automatically. A `.env` copied from `.env.example` points at the team's cloud database, which needs a password you do not have, so the backend fails to connect.

Check that the backend can reach MongoDB:

```bash
npm run check:db
```

It prints `✅ Connected.` and the number of saved packages, which is 0 the first time. If it prints `❌ Database connection error:`, see the checklist in step 3.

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

- **MongoDB is running.** A reason that contains `ECONNREFUSED` and `27017` means nothing is answering on the MongoDB port. Start it again:
  - Windows: open the **Services** app, find **MongoDB Server**, and click **Start**.
  - macOS: `brew services start mongodb-community`
  - Linux: `sudo systemctl start mongod`
  - Docker: `docker start hotel-mongo`
- **There is no `.env` file in the project folder.** If there is one, the backend connects to the address inside it instead of your local database. Delete or rename it.
- **Port 5000 is free.** The front end expects the backend on port 5000. On macOS, AirPlay Receiver uses port 5000. If you see `EADDRINUSE`, turn off AirPlay Receiver in System Settings.

The error message also lists checks about Atlas and `MONGO_URI`. Those apply only when you use a cloud database (see [Optional: use a shared cloud database](#optional-use-a-shared-cloud-database-mongodb-atlas)).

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
4. To check that records last, stop the backend with **Ctrl+C** in terminal 1, run `npm start` again, and reload http://127.0.0.1:5000/api/packages. Your test package is still there, because it is saved in the database and not in the server's memory.

### Optional: use a shared cloud database (MongoDB Atlas)

Skip this section if you only want to run the app on one computer.

This project's final feature stores packages in one shared cloud database, so every front desk computer sees the same list. The team's database password is not shared publicly. To try the feature, make your own free database:

1. Create a free account at https://www.mongodb.com/cloud/atlas/register and create a free **M0** cluster.
2. Under **Database Access**, add a database user with a username and password.
3. Under **Network Access**, add your current IP address. Atlas refuses any computer that is not on this list, so add the new address whenever you change networks (home, campus, or a phone hotspot).
4. Click **Connect**, then **Drivers**, and copy the connection string.
5. In the project folder, make a `.env` file from the template:

   ```bash
   cp .env.example .env      # macOS, Linux, or Git Bash
   copy .env.example .env    # Windows PowerShell or Command Prompt
   ```

6. Open `.env` and replace **everything after `MONGO_URI=`** with your own connection string, with your password filled in. The template holds the team's cluster address, so replacing only the username and password is not enough. To name the database, put `hotel-tracker` right after `.mongodb.net/`.
7. Run `npm run check:db`, then `npm start`. The password in any printed address is always shown as `****`.

Team members can instead ask a teammate for a database user on the team's cluster. In that case, replace only `<db_username>` and `<db_password>` in `.env`.

Never commit `.env` (`.gitignore` already keeps it out), and never paste a real connection string into code, issues, or screenshots.

## How to use the new feature: shared package records

The feature is that package records are stored in one shared database instead of separately on each computer. A package logged at one front desk computer shows up on every other computer that uses the same database.

To see it, you need two computers that both followed [the cloud database steps](#optional-use-a-shared-cloud-database-mongodb-atlas) with the **same** connection string, and both have their own IP address on the Atlas access list:

1. On both computers, run `npm start` (terminal 1) and `npm run dev` (terminal 2).
2. On computer A, log a package with test values, for example tracking number `TEST-DEMO-001`.
3. On computer B, open http://127.0.0.1:5000/api/packages. The package from computer A is in the list, even though nobody typed it on computer B.

With the local setup from steps 1 to 5, the records are saved only on your own computer, but they still last after the server restarts (step 5, item 4).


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

1. Make sure MongoDB is running on your computer (or that `.env` holds your Atlas connection string).
2. Terminal 1: `npm start` (backend, port 5000). Wait for `✅ Connected to MongoDB`.
3. Terminal 2: `npm run dev` (front end, port 5173), then open http://localhost:5173.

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
