const express = require("express");
const {
  hashPassword,
  verifyPassword,
  generateSessionToken,
  hashSessionToken
} = require("../utils/password");
const {
  SESSION_COOKIE_NAME,
  parseCookies,
  serializeSessionCookie
} = require("../utils/cookies");

const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function createSession(pool, userId) {
  const rawToken = generateSessionToken();
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000)
    .toISOString()
    .slice(0, 19)
    .replace("T", " ");

  await pool.query(
    "INSERT INTO user_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
    [tokenHash, userId, expiresAt]
  );

  return rawToken;
}

function createAuthRoutes(pool, { attachUser }) {
  const router = express.Router();

  router.get("/me", attachUser, (req, res) => {
    res.status(200).json({
      success: true,
      authenticated: Boolean(req.user),
      user: req.user || null
    });
  });

  router.post("/register", async (req, res, next) => {
    try {
      const name = String(req.body?.name || "").trim();
      const email = String(req.body?.email || "").trim().toLowerCase();
      const password = String(req.body?.password || "");

      if (!name || name.length > 120) {
        return res.status(400).json({
          success: false,
          message: "Please enter your name (up to 120 characters)."
        });
      }

      if (!EMAIL_REGEX.test(email) || email.length > 190) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email address."
        });
      }

      if (password.length < 6 || password.length > 128) {
        return res.status(400).json({
          success: false,
          message: "Password must be between 6 and 128 characters."
        });
      }

      const [existing] = await pool.query(
        "SELECT id FROM users WHERE email = ? LIMIT 1",
        [email]
      );
      if (existing.length > 0) {
        return res.status(409).json({
          success: false,
          message: "An account with this email already exists. Please log in instead."
        });
      }

      const passwordHash = await hashPassword(password);
      const [result] = await pool.query(
        "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'customer')",
        [name, email, passwordHash]
      );

      const user = {
        id: result.insertId,
        name,
        email,
        role: "customer"
      };

      const token = await createSession(pool, user.id);
      res.setHeader("Set-Cookie", serializeSessionCookie(token, SESSION_DURATION_SECONDS));

      return res.status(201).json({
        success: true,
        message: "Account created successfully.",
        user
      });
    } catch (error) {
      if (
        error &&
        (error.code === "ER_DUP_ENTRY" || String(error.message || "").includes("UNIQUE constraint failed"))
      ) {
        return res.status(409).json({
          success: false,
          message: "An account with this email already exists. Please log in instead."
        });
      }
      return next(error);
    }
  });

  router.post("/login", async (req, res, next) => {
    try {
      const email = String(req.body?.email || "").trim().toLowerCase();
      const password = String(req.body?.password || "");

      if (!EMAIL_REGEX.test(email) || !password) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid email address and password."
        });
      }

      const [rows] = await pool.query(
        "SELECT id, name, email, password_hash, role FROM users WHERE email = ? LIMIT 1",
        [email]
      );

      if (!rows.length) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password."
        });
      }

      const userRow = rows[0];
      const valid = await verifyPassword(password, userRow.password_hash);
      if (!valid) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password."
        });
      }

      const token = await createSession(pool, userRow.id);
      res.setHeader("Set-Cookie", serializeSessionCookie(token, SESSION_DURATION_SECONDS));

      return res.status(200).json({
        success: true,
        message: "Logged in successfully.",
        user: {
          id: userRow.id,
          name: userRow.name,
          email: userRow.email,
          role: userRow.role
        }
      });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/logout", async (req, res, next) => {
    try {
      const cookies = parseCookies(req.headers.cookie);
      const token = cookies[SESSION_COOKIE_NAME];
      if (token) {
        await pool.query("DELETE FROM user_sessions WHERE token_hash = ?", [
          hashSessionToken(token)
        ]);
      }

      res.setHeader("Set-Cookie", serializeSessionCookie("", 0));
      return res.status(200).json({
        success: true,
        message: "Signed out successfully."
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createAuthRoutes };
