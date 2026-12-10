// TT-07 | Issue #106 | PR5 acceptance criterion 1, failure path:
// when MONGO_URI is wrong, npm start must not print "Connected to MongoDB". PR5 scope asks for
// "a clear message and a non-zero exit code when the connection fails."

//this imports mongoose so the test can stop it from reaching a real database
const mongoose = require("mongoose");

//this keeps server.js from reaching a real database or ending the test run if it starts itself when loaded
jest.spyOn(mongoose, "connect").mockRejectedValue(new Error("Tests never use a real database"));
jest.spyOn(process, "exit").mockImplementation(() => {});
const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

//this loads the backend start-up file
const server = require("../server");

//this is a made-up Atlas connection string; "test-pass" stands in for the password
const ATLAS_URI = "mongodb+srv://test-user:test-pass@example.mongodb.net/hotel-tracker";

//this starts the server with a connection that always fails and returns what it printed
async function startWithFailedConnection(reason, uri = ATLAS_URI)
{
    errorSpy.mockClear();
    const connect = jest.fn().mockRejectedValue(new Error(reason));
    const listen = jest.fn();
    const exit = jest.fn();
    const log = jest.spyOn(console, "log").mockImplementation(() => {});

    await server.startServer({ uri, connect, listen, exit });

    const printed = errorSpy.mock.calls.flat().map(String).join("\n");
    const logged = log.mock.calls.flat().map(String).join("\n");
    log.mockRestore();
    return { listen, exit, printed, logged };
}

describe("TT-07 | AC1 failure path: a failed connection is clear and stops the server", () =>
{
    test("AC1: exits with code 1 and never starts listening", async () =>
    {
        const { listen, exit, logged } = await startWithFailedConnection("querySrv ENOTFOUND _mongodb._tcp.example.mongodb.net");

        //this checks the server stopped with a non-zero code instead of running without a database
        expect(exit).toHaveBeenCalledWith(1);
        expect(listen).not.toHaveBeenCalled();
        expect(logged).not.toContain("Connected to MongoDB");
    });

    test("AC1: prints the reason and what to check", async () =>
    {
        const { printed } = await startWithFailedConnection("Server selection timed out after 30000 ms");

        //this checks the message names the problem, the reason, and the two usual fixes
        expect(printed).toContain("Database connection error");
        expect(printed).toContain("Server selection timed out after 30000 ms");
        expect(printed).toContain("MONGO_URI");
        expect(printed).toContain("Network Access");
    });

    test("AC1: never prints the database password", async () =>
    {
        const { printed } = await startWithFailedConnection(`bad auth : Authentication failed for ${ATLAS_URI}`);

        //this checks the password is hidden even when the driver's own error repeats the connection string
        expect(printed).not.toContain("test-pass");
        expect(printed).toContain("example.mongodb.net");
    });

    test("AC1: never prints a password that contains an unescaped @", async () =>
    {
        //this is a mistyped connection string: the "@" in the password should have been written as %40
        const uri = "mongodb+srv://test-user:pa@ss-word@example.mongodb.net/hotel-tracker";
        const { printed } = await startWithFailedConnection(`Could not connect with ${uri}`, uri);

        //this checks that no piece of the password shows up anywhere in the message
        expect(printed).not.toContain("pa@ss");
        expect(printed).not.toContain("ss-word");
        expect(printed).toContain("example.mongodb.net");
    });

    test("AC1: hides a connection string that is missing mongodb://", async () =>
    {
        //this is a mistyped connection string with no scheme, so the password cannot be found safely
        const uri = "test-user:secret-pass@example.mongodb.net/hotel-tracker";
        const { printed } = await startWithFailedConnection(`Invalid scheme in ${uri}`, uri);

        //this checks the whole connection string is left out instead of being printed with its password
        expect(printed).not.toContain("secret-pass");
        expect(printed).toContain("connection string hidden");
    });
});
