const express = require("express");
const pool = require("../config/db");

const router = express.Router();

// Confirms that the Express API is running.
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MindFull Photography API is running."
  });
});

// Confirms that the API can communicate with MySQL.
router.get("/db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS databaseConnected");

    res.status(200).json({
      success: true,
      message: "MySQL connection is working.",
      databaseConnected: rows[0].databaseConnected === 1
    });
  } catch (error) {
    console.error("Database health check failed:", error.message);
    res.status(503).json({
      success: false,
      message: "The API is running, but the database connection failed."
    });
  }
});

module.exports = router;
