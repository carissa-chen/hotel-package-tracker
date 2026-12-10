const fs = require("fs");

describe("PR5 Issue #104", () => {
  test("AC1: uses the MongoDB environment configuration and reports a successful connection", () => {
    const source = fs.readFileSync("server.js", "utf8");

    expect(source).toMatch(/MONGO_URI/);
    expect(source).toMatch(/Connected to MongoDB/);
  });

  test("AC5: protects the real connection string and provides placeholder credentials", () => {
    const gitignore = fs.readFileSync(".gitignore", "utf8");
    const example = fs.readFileSync(".env.example", "utf8");

    expect(gitignore).toMatch(/\.env/);
    expect(example).toMatch(/<db_username>/);
    expect(example).toMatch(/<db_password>/);
    expect(example).not.toMatch(/mongodb\+srv:\/\/[^<\s]+:[^<\s]+@/);
  });
});