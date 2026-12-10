require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';
const LOCAL_MONGO_URI = 'mongodb://localhost:27017/hotel-tracker';

// Use MONGO_URI from .env when it is set, otherwise the local MongoDB fallback.
function getMongoUri(env = process.env) {
  const uri = String(env.MONGO_URI || '').trim();
  return uri || LOCAL_MONGO_URI;
}

// Returns the password in a connection string, or '' when there is none.
function getPassword(uri) {
  const match = /^[a-z+]+:\/\/[^:/@]+:([^@]*)@/i.exec(uri);
  return match ? match[1] : '';
}

// Replaces the password in a connection string with **** so it is safe to print.
function maskMongoUri(uri) {
  const password = getPassword(uri);
  return password ? uri.split(`:${password}@`).join(':****@') : uri;
}

// Builds the message printed when the database cannot be reached. It never contains the password.
function describeConnectionError(error, uri) {
  const password = getPassword(uri);
  let reason = String((error && error.message) || error);
  if (password) {
    reason = reason.split(password).join('****');
  }
  return [
    `❌ Database connection error: could not connect to ${maskMongoUri(uri)}`,
    `   Reason: ${reason}`,
    '   Check that:',
    '   - .env exists in the project folder and its line starts with MONGO_URI=',
    '   - the username and password in MONGO_URI are correct',
    '   - your current IP address is on the Atlas Network Access list',
  ].join('\n');
}

// Connects to the database, then starts the web server. The options let tests swap in stand-ins.
async function startServer({
  uri = getMongoUri(),
  connect = (target) => mongoose.connect(target),
  listen = () => app.listen(PORT, HOST, () => {
    console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
  }),
  exit = (code) => process.exit(code),
} = {}) {
  try {
    await connect(uri);
    console.log('✅ Connected to MongoDB');
    return listen();
  } catch (error) {
    console.error(describeConnectionError(error, uri));
    return exit(1);
  }
}

// Start only when run directly (npm start), not when a test or script loads this file.
if (require.main === module) {
  startServer();
}

module.exports = {
  LOCAL_MONGO_URI,
  getMongoUri,
  maskMongoUri,
  describeConnectionError,
  startServer,
};
