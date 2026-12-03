const express = require("express");
const path = require("path");
const defaultPool = require("./config/db");
const { createAuthMiddleware } = require("./middleware/auth");
const { createHealthRoutes } = require("./routes/health.routes");
const { createAuthRoutes } = require("./routes/auth.routes");
const { createProductsRoutes } = require("./routes/products.routes");
const { createCartRoutes } = require("./routes/cart.routes");
const { createOrdersRoutes } = require("./routes/orders.routes");
const { createEnquiriesRoutes } = require("./routes/enquiries.routes");
const { createMemoriesRoutes } = require("./routes/memories.routes");
const { createReviewsRoutes } = require("./routes/reviews.routes");
const { createAdminRoutes } = require("./routes/admin.routes");
const { createCustomDesignsRoutes } = require("./routes/customDesigns.routes");
const { UPLOADS_ROOT } = require("./utils/upload");

function createApp(pool = defaultPool) {
  const app = express();
  const authMiddleware = createAuthMiddleware(pool);

  app.disable("x-powered-by");
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));

  // API routes are registered before the frontend static files.
  app.use("/api/health", createHealthRoutes(pool));
  app.use("/api/auth", createAuthRoutes(pool, authMiddleware));
  app.use("/api/products", createProductsRoutes(pool));
  app.use("/api/cart", createCartRoutes(pool, authMiddleware));
  app.use("/api/orders", createOrdersRoutes(pool, authMiddleware));
  app.use("/api/enquiries", createEnquiriesRoutes(pool, authMiddleware));
  app.use("/api/memories", createMemoriesRoutes(pool, authMiddleware));
  app.use("/api/reviews", createReviewsRoutes(pool, authMiddleware));
  app.use("/api/custom-designs", createCustomDesignsRoutes(pool, authMiddleware));
  app.use("/api/admin", createAdminRoutes(pool, authMiddleware));

  // Serve validated user-uploaded images safely.
  app.use("/uploads", express.static(UPLOADS_ROOT, {
    dotfiles: "deny",
    index: false,
    setHeaders(res) {
      res.setHeader("X-Content-Type-Options", "nosniff");
    }
  }));

  // Return JSON 404 for unknown /api/* endpoints.
  app.use("/api", (req, res) => {
    res.status(404).json({
      success: false,
      message: "API endpoint not found."
    });
  });

  // Prevent visitors from requesting backend source and project configuration.
  app.use((req, res, next) => {
    const requestedPath = decodeURIComponent(req.path).toLowerCase();
    const blockedPaths = [
      "/app.js",
      "/server.js",
      "/package.json",
      "/package-lock.json",
      "/.git",
      "/.env",
      "/.gitignore",
      "/config",
      "/routes",
      "/database",
      "/middleware",
      "/utils",
      "/tests",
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

  // Global JSON error handler for API requests.
  app.use((err, req, res, next) => {
    console.error("Unhandled API error:", err);
    if (res.headersSent) return next(err);

    if (req.path.startsWith("/api")) {
      return res.status(500).json({
        success: false,
        message: "An unexpected server error occurred."
      });
    }

    return res.status(500).send("Internal Server Error");
  });

  return app;
}

module.exports = { createApp };
