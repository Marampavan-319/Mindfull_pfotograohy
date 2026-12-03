const { SESSION_COOKIE_NAME, parseCookies } = require("../utils/cookies");
const { hashSessionToken } = require("../utils/password");

function createAuthMiddleware(pool) {
  async function attachUser(req, res, next) {
    try {
      const cookies = parseCookies(req.headers.cookie);
      const token = cookies[SESSION_COOKIE_NAME];
      if (!token) {
        req.user = null;
        return next();
      }

      const tokenHash = hashSessionToken(token);
      const nowUtc = new Date().toISOString().slice(0, 19).replace("T", " ");
      const [rows] = await pool.query(
        `SELECT u.id, u.name, u.email, u.role
         FROM user_sessions s
         INNER JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ?
         LIMIT 1`,
        [tokenHash, nowUtc]
      );

      req.user = rows.length ? rows[0] : null;
      req.sessionTokenHash = rows.length ? tokenHash : null;
      return next();
    } catch (error) {
      return next(error);
    }
  }

  function requireAuth(req, res, next) {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please log in to continue."
      });
    }
    return next();
  }

  function requireAdmin(req, res, next) {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Please log in to continue."
      });
    }
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Administrator access required."
      });
    }
    return next();
  }

  return { attachUser, requireAuth, requireAdmin };
}

module.exports = { createAuthMiddleware };
