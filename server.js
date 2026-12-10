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

const HIDDEN_URI = '(connection string hidden because it could not be read safely)';

// Splits "scheme://username:password@hosts/db" into its parts. The host part never contains "@",
// so the credentials end at the LAST "@". This also handles a password with an unescaped "@".
// Returns null when there are no credentials, and { unreadable: true } when "@" comes before "://".
function splitCredentials(uri) {
  const at = uri.lastIndexOf('@');
  if (at === -1) return null;
  const schemeEnd = uri.indexOf('://');
  if (schemeEnd === -1 || at < schemeEnd) return { unreadable: true };
  const credentials = uri.slice(schemeEnd + 3, at);
  const colon = credentials.indexOf(':');
  return {
    prefix: uri.slice(0, schemeEnd + 3),
    username: colon === -1 ? credentials : credentials.slice(0, colon),
    password: colon === -1 ? '' : credentials.slice(colon + 1),
    rest: uri.slice(at + 1),
  };
}

// Replaces the password in a connection string with **** so it is safe to print.
// A connection string that cannot be read safely is not printed at all.
function maskMongoUri(uri) {
  const parts = splitCredentials(uri);
  if (!parts) return uri;
  if (parts.unreadable) return HIDDEN_URI;
  const password = parts.password ? ':****' : '';
  return `${parts.prefix}${parts.username}${password}@${parts.rest}`;
}

// Removes the connection string and the password (as typed and percent-decoded) from a message.
function hideSecrets(text, uri) {
  const parts = splitCredentials(uri);
  if (!parts) return text;
  const secrets = [uri];
  if (parts.password) {
    secrets.push(parts.password);
    try {
      secrets.push(decodeURIComponent(parts.password));
    } catch {
      // The password is not valid percent-encoding; hiding it as typed is enough.
    }
  }
  return secrets
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .reduce((safe, secret) => safe.split(secret).join('****'), text);
}

// Builds the message printed when the database cannot be reached. It never contains the password.
function describeConnectionError(error, uri) {
  const reason = hideSecrets(String((error && error.message) || error), uri);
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
