// TT-06 | Issue #106 | PR5 acceptance criterion 6:
// "npm test passes with no network connection."
// This is also the trigger for risk R-TT-07: "A test that loads server.js opens a connection or ends the Jest run."

//this imports mongoose so the test can watch for connection attempts
const mongoose = require("mongoose");

//this records any connection attempt or exit instead of letting it happen
const connectSpy = jest.spyOn(mongoose, "connect").mockRejectedValue(new Error("Tests never use a real database"));
const exitSpy = jest.spyOn(process, "exit").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});

//this loads the backend start-up file the same way any other test would
const server = require("../server");

describe("TT-06 | AC6: tests can load server.js with no network connection", () =>
{
    test("AC6: loading server.js does not try to connect to a database", () =>
    {
        //this checks that nothing reached for MongoDB just because the file was loaded
        expect(connectSpy).not.toHaveBeenCalled();
    });

    test("AC6: loading server.js does not end the test run", async () =>
    {
        //this waits for any start-up work that was triggered on load to finish
        await new Promise((resolve) => setImmediate(resolve));

        //this checks that server.js never called process.exit
        expect(exitSpy).not.toHaveBeenCalled();
    });

    test("AC6: server.js exports startServer so it starts only when run directly", () =>
    {
        //this checks that starting the server is a choice the caller makes
        expect(typeof server.startServer).toBe("function");
    });
});
