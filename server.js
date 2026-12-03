require("dotenv").config();

const pool = require("./config/db");
const { createApp } = require("./app");

const app = createApp(pool);
const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  const { dialect } = await pool.ensureReady();
  app.listen(PORT, () => {
    console.log(`MindFull Photography server running at http://localhost:${PORT}`);
    console.log(`Database engine: ${dialect}`);
    console.log(`API health check: http://localhost:${PORT}/api/health`);
    console.log(`Database check: http://localhost:${PORT}/api/health/db`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
