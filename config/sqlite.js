const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const SQLITE_SCHEMA = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS user_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_sessions_user ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_expires ON user_sessions(expires_at);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  product_type TEXT NOT NULL DEFAULT 'combo',
  product_group TEXT NULL,
  price REAL NULL DEFAULT 0,
  price_label TEXT NOT NULL DEFAULT '',
  details_json TEXT NULL,
  image_url TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);

CREATE TABLE IF NOT EXISTS custom_designs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  frame_style TEXT NOT NULL,
  frame_shape TEXT NOT NULL,
  frame_size TEXT NOT NULL,
  border_style TEXT NOT NULL,
  background_type TEXT NOT NULL,
  background_value TEXT NOT NULL,
  layout_id TEXT NOT NULL,
  design_config_json TEXT NOT NULL,
  preview_image_path TEXT NULL,
  unit_price REAL NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_custom_designs_user ON custom_designs(user_id);

CREATE TABLE IF NOT EXISTS custom_design_photos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  design_id INTEGER NULL,
  image_path TEXT NOT NULL,
  original_name TEXT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (design_id) REFERENCES custom_designs(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_custom_photos_user ON custom_design_photos(user_id);

CREATE TABLE IF NOT EXISTS cart_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  product_id INTEGER NULL,
  custom_design_id INTEGER NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (custom_design_id) REFERENCES custom_designs(id) ON DELETE CASCADE,
  UNIQUE (user_id, product_id),
  UNIQUE (user_id, custom_design_id)
);

CREATE INDEX IF NOT EXISTS idx_cart_items_user ON cart_items(user_id);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  order_number TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending',
  subtotal REAL NOT NULL,
  shipping_amount REAL NOT NULL DEFAULT 0,
  total_amount REAL NOT NULL,
  has_unpriced_items INTEGER NOT NULL DEFAULT 0,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NULL,
  shipping_address TEXT,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NULL,
  custom_design_id INTEGER NULL,
  product_name TEXT NOT NULL,
  unit_price REAL NOT NULL DEFAULT 0,
  price_label TEXT NOT NULL DEFAULT '',
  custom_options_json TEXT NULL,
  preview_image_path TEXT NULL,
  quantity INTEGER NOT NULL,
  line_total REAL NOT NULL DEFAULT 0,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
  FOREIGN KEY (custom_design_id) REFERENCES custom_designs(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NULL,
  product_slug TEXT NULL,
  product_name TEXT NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NULL,
  customer_phone TEXT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);

CREATE TABLE IF NOT EXISTS customer_memories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NULL,
  customer_name TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  product_slug TEXT NULL,
  product_name TEXT NOT NULL,
  category TEXT NOT NULL,
  image_path TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  is_demo INTEGER NOT NULL DEFAULT 0,
  reviewed_by INTEGER NULL,
  reviewed_at TEXT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_memories_status_category ON customer_memories(status, category);
CREATE INDEX IF NOT EXISTS idx_memories_user ON customer_memories(user_id);

CREATE TABLE IF NOT EXISTS customer_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NULL,
  customer_name TEXT NOT NULL,
  avatar_url TEXT NULL,
  product_slug TEXT NOT NULL,
  product_name TEXT NOT NULL,
  rating INTEGER NOT NULL,
  review_text TEXT NOT NULL,
  photo_path TEXT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  is_demo INTEGER NOT NULL DEFAULT 0,
  reviewed_by INTEGER NULL,
  reviewed_at TEXT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_reviews_status_product ON customer_reviews(status, product_slug);
CREATE INDEX IF NOT EXISTS idx_reviews_user ON customer_reviews(user_id);
`;

function toUtcDateTimeString(date) {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

function normalizeSqliteParam(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (value instanceof Date) return toUtcDateTimeString(value);
  return value;
}

function migrateSqliteSchema(db) {
  const cartCols = db.prepare("PRAGMA table_info(cart_items)").all();
  const hasCustomDesignCol = cartCols.some((c) => c.name === "custom_design_id");
  const productCol = cartCols.find((c) => c.name === "product_id");

  if (!hasCustomDesignCol || (productCol && productCol.notnull === 1)) {
    db.exec(`
      PRAGMA foreign_keys = OFF;
      BEGIN IMMEDIATE;
      CREATE TABLE cart_items_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        product_id INTEGER NULL,
        custom_design_id INTEGER NULL,
        quantity INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
        FOREIGN KEY (custom_design_id) REFERENCES custom_designs(id) ON DELETE CASCADE,
        UNIQUE (user_id, product_id),
        UNIQUE (user_id, custom_design_id)
      );
      INSERT INTO cart_items_new (id, user_id, product_id, quantity, created_at, updated_at)
      SELECT id, user_id, product_id, quantity, created_at, updated_at FROM cart_items;
      DROP TABLE cart_items;
      ALTER TABLE cart_items_new RENAME TO cart_items;
      CREATE INDEX IF NOT EXISTS idx_cart_items_user ON cart_items(user_id);
      COMMIT;
      PRAGMA foreign_keys = ON;
    `);
  }

  const orderItemCols = db.prepare("PRAGMA table_info(order_items)").all();
  if (!orderItemCols.some((c) => c.name === "custom_design_id")) {
    db.exec("ALTER TABLE order_items ADD COLUMN custom_design_id INTEGER NULL;");
  }
  if (!orderItemCols.some((c) => c.name === "custom_options_json")) {
    db.exec("ALTER TABLE order_items ADD COLUMN custom_options_json TEXT NULL;");
  }
  if (!orderItemCols.some((c) => c.name === "preview_image_path")) {
    db.exec("ALTER TABLE order_items ADD COLUMN preview_image_path TEXT NULL;");
  }
}

function createSqlitePool(dbPath = path.join(__dirname, "..", "database", "mindfull.db")) {
  if (dbPath !== ":memory:") {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec(SQLITE_SCHEMA);
  migrateSqliteSchema(db);

  async function query(sql, params = []) {
    const trimmed = sql.trim();
    const bound = params.map(normalizeSqliteParam);
    const stmt = db.prepare(trimmed);

    if (/^(SELECT|WITH|PRAGMA)\b/i.test(trimmed)) {
      const rows = stmt.all(...bound).map((row) => ({ ...row }));
      return [rows];
    }

    const result = stmt.run(...bound);
    return [{
      insertId: Number(result.lastInsertRowid || 0),
      affectedRows: Number(result.changes || 0)
    }];
  }

  async function getConnection() {
    return {
      query,
      async beginTransaction() {
        db.exec("BEGIN IMMEDIATE");
      },
      async commit() {
        db.exec("COMMIT");
      },
      async rollback() {
        db.exec("ROLLBACK");
      },
      release() {}
    };
  }

  async function end() {
    db.close();
  }

  return {
    dialect: "sqlite",
    dbPath,
    query,
    getConnection,
    end
  };
}

module.exports = { createSqlitePool, SQLITE_SCHEMA };
