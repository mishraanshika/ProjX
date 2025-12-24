import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const settings = require("./settings_raw.json");
const landingPageSettings = require("./landing_settings_raw.json");

// PostgreSQL connection
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// Test route
app.get("/api/v1/test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ server_time: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/api/v1/get_settings", (req, res) => {
  res.status(200).json(settings);
});

app.post("/api/v1/get_web_landing_page_settings", (req, res) => {
  res.status(200).json(landingPageSettings);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
