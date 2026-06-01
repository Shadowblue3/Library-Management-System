// src/db/connect.js
const oracledb = require('oracledb');
const { DB_USER, DB_PASSWORD, DB_CONNECTION_STRING } = require("../config/config");

/**
 * sessionCallback function to initialize each new session in the pool.
 * It ensures the session is connected to the 'xepdb1' pluggable database.
 */
const initSession = async (connection, requestedTag, callback) => {
  try {
    await connection.execute(`ALTER SESSION SET CONTAINER=xepdb1`);
    callback();
  } catch (err) {
    callback(err);
  }
};

async function connectDB() {
  console.log(DB_USER, DB_PASSWORD, DB_CONNECTION_STRING);
  try {
    // Creating a connection pool optimizes performance by reusing connections
    await oracledb.createPool({
      user: DB_USER,
      password: DB_PASSWORD,
      connectString: DB_CONNECTION_STRING,
      poolMin: 2,   // Minimum number of connections to keep open
      poolMax: 10,  // Maximum connections the pool can grow to
      poolIncrement: 1,
      sessionCallback: initSession
    });

    console.log('✅ Oracle Database Connection Pool initialized successfully.');
  } catch (err) {
    console.error('❌ Database connection failed pool initialization:', err);
    process.exit(1); // Stop the server if the database fails to connect
  }
}

module.exports = connectDB;