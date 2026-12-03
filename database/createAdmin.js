require("dotenv").config();

const pool = require("../config/db");
const { hashPassword } = require("../utils/password");

async function createOrPromoteAdmin({ name, email, password }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const cleanName = String(name || "MindFull Admin").trim();
  const cleanPassword = String(password || "");

  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    throw new Error("A valid admin email is required.");
  }
  if (cleanPassword.length < 8) {
    throw new Error("Admin password must be at least 8 characters.");
  }

  const passwordHash = await hashPassword(cleanPassword);
  const [existing] = await pool.query(
    "SELECT id FROM users WHERE email = ? LIMIT 1",
    [normalizedEmail]
  );

  if (existing.length) {
    await pool.query(
      "UPDATE users SET name = ?, password_hash = ?, role = 'admin' WHERE id = ?",
      [cleanName, passwordHash, existing[0].id]
    );
    return { id: existing[0].id, email: normalizedEmail, action: "updated" };
  }

  const [result] = await pool.query(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
    [cleanName, normalizedEmail, passwordHash]
  );
  return { id: result.insertId, email: normalizedEmail, action: "created" };
}

if (require.main === module) {
  const [, , cliEmail, cliPassword, cliName] = process.argv;
  const email = cliEmail || process.env.ADMIN_EMAIL;
  const password = cliPassword || process.env.ADMIN_PASSWORD;
  const name = cliName || process.env.ADMIN_NAME || "MindFull Admin";

  if (!email || !password) {
    console.error("Usage: npm run create-admin -- <email> <password> [name]");
    console.error("Or set ADMIN_EMAIL and ADMIN_PASSWORD in .env.");
    process.exit(1);
  }

  createOrPromoteAdmin({ name, email, password })
    .then(async (res) => {
      console.log(`Admin account ${res.action}: ${res.email} (id=${res.id}, db=${pool.dialect})`);
      await pool.end();
    })
    .catch(async (error) => {
      console.error("Failed to create admin:", error.message);
      await pool.end();
      process.exit(1);
    });
}

module.exports = { createOrPromoteAdmin };
