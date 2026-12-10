// TT-05 | Issue #106 | PR5 acceptance criterion 1:
// "With MONGO_URI set in .env, npm start prints 'Connected to MongoDB'."

//this imports mongoose so the test can stop it from reaching a real database
const mongoose = require("mongoose");

//this keeps server.js from reaching a real database or ending the test run if it starts itself when loaded
jest.spyOn(mongoose, "connect").mockRejectedValue(new Error("Tests never use a real database"));
jest.spyOn(process, "exit").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});

//this loads the backend start-up file
const server = require("../server");

//this is a made-up Atlas connection string, not the team's real one
const ATLAS_URI = "mongodb+srv://test-user:test-pass@example.mongodb.net/hotel-tracker";
const LOCAL_URI = "mongodb://localhost:27017/hotel-tracker";

describe("TT-05 | AC1: the server connects to the database named in MONGO_URI", () =>
{
    test("AC1: uses MONGO_URI when it is set", () =>
    {
        //this checks that the connection string from .env is the one the server picks
        expect(server.getMongoUri({ MONGO_URI: ATLAS_URI })).toBe(ATLAS_URI);
    });

    test("AC1: falls back to the local database when MONGO_URI is missing or blank", () =>
    {
        //this checks the local fallback that PR5 kept in scope
        expect(server.getMongoUri({})).toBe(LOCAL_URI);
        expect(server.getMongoUri({ MONGO_URI: "   " })).toBe(LOCAL_URI);
    });

    test("AC1: connects with MONGO_URI and prints 'Connected to MongoDB'", async () =>
    {
        //this replaces the real connection and web server with stand-ins the test can inspect
        const connect = jest.fn().mockResolvedValue();
        const listen = jest.fn();
        const exit = jest.fn();
        const log = jest.spyOn(console, "log").mockImplementation(() => {});

        await server.startServer({ uri: ATLAS_URI, connect, listen, exit });

        //this checks the server used MONGO_URI, printed the success line, and started listening
        expect(connect).toHaveBeenCalledWith(ATLAS_URI);
        expect(log).toHaveBeenCalledWith(expect.stringContaining("Connected to MongoDB"));
        expect(listen).toHaveBeenCalledTimes(1);
        expect(exit).not.toHaveBeenCalled();

        log.mockRestore();
    });

    describe("AC1: npm start picks the database from the environment when no address is passed in", () =>
    {
        //this saves the real MONGO_URI so each test can change it and put it back afterwards
        const savedUri = process.env.MONGO_URI;
        afterEach(() =>
        {
            if (savedUri === undefined) delete process.env.MONGO_URI;
            else process.env.MONGO_URI = savedUri;
        });

        //this starts the server the way npm start does, without passing uri, and returns the address it connected to
        async function connectedTo()
        {
            const connect = jest.fn().mockResolvedValue();
            const log = jest.spyOn(console, "log").mockImplementation(() => {});
            await server.startServer({ connect, listen: jest.fn(), exit: jest.fn() });
            log.mockRestore();
            return connect.mock.calls[0][0];
        }

        test("AC1: connects to MONGO_URI when it is set", async () =>
        {
            process.env.MONGO_URI = ATLAS_URI;
            expect(await connectedTo()).toBe(ATLAS_URI);
        });

        test("AC1: connects to the local database when MONGO_URI is missing", async () =>
        {
            delete process.env.MONGO_URI;
            expect(await connectedTo()).toBe(LOCAL_URI);
        });

        test("AC1: connects to the local database when MONGO_URI is blank", async () =>
        {
            process.env.MONGO_URI = "   ";
            expect(await connectedTo()).toBe(LOCAL_URI);
        });
    });
});
