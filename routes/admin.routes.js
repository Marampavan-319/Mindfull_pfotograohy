const express = require("express");
const { formatMemory } = require("./memories.routes");
const { formatReview } = require("./reviews.routes");
const { deleteUploadedFile } = require("../utils/upload");

const VALID_MODERATION_STATUSES = new Set(["approved", "rejected", "pending"]);

function createAdminRoutes(pool, { attachUser, requireAuth, requireAdmin }) {
  const router = express.Router();

  router.use(attachUser, requireAuth, requireAdmin);

  router.get("/overview", async (req, res, next) => {
    try {
      const [memRows] = await pool.query(
        "SELECT status, COUNT(*) AS count FROM customer_memories GROUP BY status"
      );
      const [revRows] = await pool.query(
        "SELECT status, COUNT(*) AS count FROM customer_reviews GROUP BY status"
      );
      const [orderRows] = await pool.query("SELECT COUNT(*) AS count FROM orders");
      const [enqRows] = await pool.query("SELECT COUNT(*) AS count FROM enquiries");

      const toCounts = (rows) => {
        const counts = { pending: 0, approved: 0, rejected: 0 };
        for (const r of rows) {
          counts[r.status] = Number(r.count || 0);
        }
        return counts;
      };

      return res.status(200).json({
        success: true,
        overview: {
          memories: toCounts(memRows),
          reviews: toCounts(revRows),
          orders: Number(orderRows[0]?.count || 0),
          enquiries: Number(enqRows[0]?.count || 0)
        }
      });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/memories", async (req, res, next) => {
    try {
      const statusFilter = String(req.query.status || "all").trim().toLowerCase();
      const conditions = [];
      const params = [];

      if (statusFilter !== "all") {
        if (!VALID_MODERATION_STATUSES.has(statusFilter)) {
          return res.status(400).json({ success: false, message: "Invalid status filter." });
        }
        conditions.push("status = ?");
        params.push(statusFilter);
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, title, description, product_slug,
                product_name, category, image_path, status, is_demo, reviewed_at, created_at
         FROM customer_memories
         ${whereClause}
         ORDER BY CASE WHEN status = 'pending' THEN 0 ELSE 1 END, created_at DESC, id DESC`,
        params
      );

      return res.status(200).json({
        success: true,
        memories: rows.map(formatMemory)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.patch("/memories/:id", async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const status = String(req.body?.status || "").trim().toLowerCase();

      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ success: false, message: "Invalid memory ID." });
      }

      if (status !== "approved" && status !== "rejected") {
        return res.status(400).json({
          success: false,
          message: "Status must be 'approved' or 'rejected'."
        });
      }

      const nowUtc = new Date().toISOString().slice(0, 19).replace("T", " ");
      const [result] = await pool.query(
        "UPDATE customer_memories SET status = ?, reviewed_by = ?, reviewed_at = ? WHERE id = ?",
        [status, req.user.id, nowUtc, id]
      );

      if (!result.affectedRows) {
        return res.status(404).json({ success: false, message: "Memory not found." });
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, title, description, product_slug,
                product_name, category, image_path, status, is_demo, reviewed_at, created_at
         FROM customer_memories WHERE id = ? LIMIT 1`,
        [id]
      );

      return res.status(200).json({
        success: true,
        message: `Memory ${status}.`,
        memory: formatMemory(rows[0])
      });
    } catch (error) {
      return next(error);
    }
  });

  router.delete("/memories/:id", async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ success: false, message: "Invalid memory ID." });
      }

      const [rows] = await pool.query(
        "SELECT id, image_path FROM customer_memories WHERE id = ? LIMIT 1",
        [id]
      );
      if (!rows.length) {
        return res.status(404).json({ success: false, message: "Memory not found." });
      }

      await pool.query("DELETE FROM customer_memories WHERE id = ?", [id]);
      deleteUploadedFile(rows[0].image_path);

      return res.status(200).json({
        success: true,
        message: "Memory deleted."
      });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/reviews", async (req, res, next) => {
    try {
      const statusFilter = String(req.query.status || "all").trim().toLowerCase();
      const conditions = [];
      const params = [];

      if (statusFilter !== "all") {
        if (!VALID_MODERATION_STATUSES.has(statusFilter)) {
          return res.status(400).json({ success: false, message: "Invalid status filter." });
        }
        conditions.push("status = ?");
        params.push(statusFilter);
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, avatar_url, product_slug, product_name,
                rating, review_text, photo_path, status, is_demo, reviewed_at, created_at
         FROM customer_reviews
         ${whereClause}
         ORDER BY CASE WHEN status = 'pending' THEN 0 ELSE 1 END, created_at DESC, id DESC`,
        params
      );

      return res.status(200).json({
        success: true,
        reviews: rows.map(formatReview)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.patch("/reviews/:id", async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const status = String(req.body?.status || "").trim().toLowerCase();

      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ success: false, message: "Invalid review ID." });
      }

      if (status !== "approved" && status !== "rejected") {
        return res.status(400).json({
          success: false,
          message: "Status must be 'approved' or 'rejected'."
        });
      }

      const nowUtc = new Date().toISOString().slice(0, 19).replace("T", " ");
      const [result] = await pool.query(
        "UPDATE customer_reviews SET status = ?, reviewed_by = ?, reviewed_at = ? WHERE id = ?",
        [status, req.user.id, nowUtc, id]
      );

      if (!result.affectedRows) {
        return res.status(404).json({ success: false, message: "Review not found." });
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, avatar_url, product_slug, product_name,
                rating, review_text, photo_path, status, is_demo, reviewed_at, created_at
         FROM customer_reviews WHERE id = ? LIMIT 1`,
        [id]
      );

      return res.status(200).json({
        success: true,
        message: `Review ${status}.`,
        review: formatReview(rows[0])
      });
    } catch (error) {
      return next(error);
    }
  });

  router.delete("/reviews/:id", async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ success: false, message: "Invalid review ID." });
      }

      const [rows] = await pool.query(
        "SELECT id, photo_path FROM customer_reviews WHERE id = ? LIMIT 1",
        [id]
      );
      if (!rows.length) {
        return res.status(404).json({ success: false, message: "Review not found." });
      }

      await pool.query("DELETE FROM customer_reviews WHERE id = ?", [id]);
      deleteUploadedFile(rows[0].photo_path);

      return res.status(200).json({
        success: true,
        message: "Review deleted."
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createAdminRoutes };
