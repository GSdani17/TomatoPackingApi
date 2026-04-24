// connection.js
const sql = require("mssql");
require("dotenv").config();

const dbSettings = {
  user: process.env.USER,
  password: process.env.PASSWORD,
  server: process.env.SERVER,
  database: process.env.DATABASE,
  requestTimeout: 600000, // 10 minutos
  pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
  options: { encrypt: false, trustServerCertificate: true },
};

let pool;

module.exports = {
  async getConnection() {
    try {
      if (pool) {
        return pool;
      }

      pool = await sql.connect(dbSettings);
      console.log("SQL Server conectado");

      return pool;

    } catch (error) {
      console.error("Error al conectar SQL:", error);
      throw error;
    }
  },
};