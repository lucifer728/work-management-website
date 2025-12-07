import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

console.log("Using DB:", process.env.DB_HOST, process.env.DB_PORT);

// 🔥 Use POOL instead of single connection
export const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  ssl: {
    rejectUnauthorized: false,
  }
});
