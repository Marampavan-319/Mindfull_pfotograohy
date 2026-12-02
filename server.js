require("dotenv").config();

const express = require("express");
const path = require("path");
const healthRoutes = require("./routes/health.routes");

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// API routes are registered before the frontend static files.
app.use("/api/health", healthRoutes);

// Prevent visitors from requesting backend source and project configuration.
app.use((req, res, next) => {
  const requestedPath = decodeURIComponent(req.path).toLowerCase();
  const blockedPaths = [
    "/server.js",
    "/package.json",
    "/package-lock.json",
    "/.git",
    "/.env",
    "/.gitignore",
    "/config",
    "/routes",
    "/database",
    "/node_modules"
  ];

  if (blockedPaths.some((blocked) =>
    requestedPath === blocked || requestedPath.startsWith(blocked + "/")
  )) {
    return res.sendStatus(404);
  }

  next();
});

// Serve the existing HTML, CSS, JavaScript and image assets.
app.use(express.static(path.join(__dirname), {
  dotfiles: "deny",
  index: "index.html",
  extensions: ["html"]
}));

app.listen(PORT, () => {
  console.log(`MindFull Photography server running at http://localhost:${PORT}`);
  console.log(`API health check: http://localhost:${PORT}/api/health`);
  console.log(`Database check: http://localhost:${PORT}/api/health/db`);
});
