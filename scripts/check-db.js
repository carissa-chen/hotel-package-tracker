// npm run check:db
// Connects to the database in MONGO_URI (or the local fallback), reports the result, and exits.
// It needs the network, so it is kept out of npm test and CI.
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const { getMongoUri, maskMongoUri, describeConnectionError } = require('../server');

async function checkDb() {
  const uri = getMongoUri();
  console.log(`Checking database: ${maskMongoUri(uri)}`);

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    await mongoose.connection.db.admin().ping();
    const count = await mongoose.connection.db.collection('packages').countDocuments();
    console.log(`✅ Connected. Database "${mongoose.connection.name}" answered, and the packages collection holds ${count} record(s).`);
    process.exitCode = 0;
  } catch (error) {
    console.error(describeConnectionError(error, uri));
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

checkDb();
