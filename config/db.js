const path = require("path");
const mysql = require("mysql2/promise");
const { createSqlitePool } = require("./sqlite");
const catalogProducts = require("../database/catalogData");
const { demoMemories, demoReviews } = require("../database/demoShowcase");
const { hashPassword } = require("../utils/password");

function createMysqlPool() {
  return mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "mindfull_photography",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 1500,
    charset: "utf8mb4"
  });
}

async function syncProductsAndDemo(targetPool) {
  for (const product of catalogProducts) {
    const detailsJson = JSON.stringify(product.details || []);
    const [existing] = await targetPool.query(
      "SELECT id FROM products WHERE slug = ? LIMIT 1",
      [product.id]
    );
    if (existing.length) {
      await targetPool.query(
        `UPDATE products
         SET name = ?, description = ?, category = ?, product_type = ?, product_group = ?,
             price = ?, price_label = ?, details_json = ?, image_url = ?, is_active = 1
         WHERE id = ?`,
        [
          product.name,
          product.description,
          product.category,
          product.type,
          product.group || null,
          product.price,
          product.priceLabel,
          detailsJson,
          product.image || null,
          existing[0].id
        ]
      );
    } else {
      await targetPool.query(
        `INSERT INTO products (
           slug, name, description, category, product_type, product_group,
           price, price_label, details_json, image_url, is_active
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [
          product.id,
          product.name,
          product.description,
          product.category,
          product.type,
          product.group || null,
          product.price,
          product.priceLabel,
          detailsJson,
          product.image || null
        ]
      );
    }
  }

  const [memCountRows] = await targetPool.query("SELECT COUNT(*) AS count FROM customer_memories");
  if (Number(memCountRows[0]?.count || 0) === 0) {
    for (const memory of demoMemories) {
      await targetPool.query(
        `INSERT INTO customer_memories (
           user_id, customer_name, title, description, product_slug, product_name,
           category, image_path, status, is_demo
         ) VALUES (NULL, ?, ?, ?, ?, ?, ?, ?, 'approved', 1)`,
        [
          memory.customerName,
          memory.title,
          memory.description,
          memory.productSlug,
          memory.productName,
          memory.category,
          memory.imagePath
        ]
      );
    }
  }

  const [revCountRows] = await targetPool.query("SELECT COUNT(*) AS count FROM customer_reviews");
  if (Number(revCountRows[0]?.count || 0) === 0) {
    for (const review of demoReviews) {
      await targetPool.query(
        `INSERT INTO customer_reviews (
           user_id, customer_name, avatar_url, product_slug, product_name,
           rating, review_text, photo_path, status, is_demo
         ) VALUES (NULL, ?, ?, ?, ?, ?, ?, ?, 'approved', 1)`,
        [
          review.customerName,
          review.avatarUrl,
          review.productSlug,
          review.productName,
          review.rating,
          review.reviewText,
          review.photoPath
        ]
      );
    }
  }

  // Optional environment-driven admin bootstrap (never exposed to public registration).
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const adminEmail = process.env.ADMIN_EMAIL.trim().toLowerCase();
    const adminName = (process.env.ADMIN_NAME || "MindFull Admin").trim();
    const [existingAdmin] = await targetPool.query(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [adminEmail]
    );
    if (!existingAdmin.length) {
      const passwordHash = await hashPassword(process.env.ADMIN_PASSWORD);
      await targetPool.query(
        "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
        [adminName, adminEmail, passwordHash]
      );
    }
  }
}

function createDatabaseProxy() {
  let activePool = null;
  let activeDialect = null;
  let initPromise = null;

  async function init() {
    const requestedClient = (process.env.DB_CLIENT || "auto").trim().toLowerCase();
    const sqlitePath = process.env.SQLITE_PATH
      ? path.resolve(process.env.SQLITE_PATH)
      : path.join(__dirname, "..", "database", "mindfull.db");

    if (requestedClient === "sqlite") {
      activePool = createSqlitePool(sqlitePath);
      activeDialect = "sqlite";
      await syncProductsAndDemo(activePool);
      return activePool;
    }

    const mysqlPool = createMysqlPool();

    if (requestedClient === "mysql") {
      activePool = mysqlPool;
      activeDialect = "mysql";
      return activePool;
    }

    try {
      await mysqlPool.query("SELECT 1");
      activePool = mysqlPool;
      activeDialect = "mysql";
      return activePool;
    } catch {
      try {
        await mysqlPool.end();
      } catch {
        // Ignore pool close errors after failed initial probe.
      }
      activePool = createSqlitePool(sqlitePath);
      activeDialect = "sqlite";
      await syncProductsAndDemo(activePool);
      return activePool;
    }
  }

  async function ensureReady() {
    if (!initPromise) {
      initPromise = init();
    }
    await initPromise;
    return { dialect: activeDialect, pool: activePool };
  }

  return {
    get dialect() {
      return activeDialect || "auto";
    },
    ensureReady,
    async query(sql, params) {
      await ensureReady();
      return activePool.query(sql, params);
    },
    async getConnection() {
      await ensureReady();
      return activePool.getConnection();
    },
    async end() {
      if (activePool && typeof activePool.end === "function") {
        await activePool.end();
      }
    }
  };
}

const pool = createDatabaseProxy();

module.exports = pool;
