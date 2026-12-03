const express = require("express");
const { uploadSingleImage, saveValidatedImage } = require("../utils/upload");

const ALLOWED_MEMORY_CATEGORIES = [
  "Family",
  "Friends",
  "College",
  "Wedding",
  "Birthday",
  "Special Occasions"
];

function formatMemory(row) {
  return {
    id: row.id,
    userId: row.user_id,
    customerName: row.customer_name,
    title: row.title,
    description: row.description,
    productSlug: row.product_slug,
    productName: row.product_name,
    category: row.category,
    imagePath: row.image_path,
    status: row.status,
    isDemo: Boolean(row.is_demo),
    reviewedAt: row.reviewed_at || null,
    createdAt: row.created_at
  };
}

function createMemoriesRoutes(pool, { attachUser, requireAuth }) {
  const router = express.Router();

  router.get("/", async (req, res, next) => {
    try {
      const conditions = ["status = 'approved'"];
      const params = [];

      if (req.query.category && req.query.category !== "all") {
        const category = String(req.query.category).trim();
        if (!ALLOWED_MEMORY_CATEGORIES.includes(category)) {
          return res.status(400).json({
            success: false,
            message: "Invalid memory category."
          });
        }
        conditions.push("category = ?");
        params.push(category);
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, title, description, product_slug,
                product_name, category, image_path, status, is_demo, reviewed_at, created_at
         FROM customer_memories
         WHERE ${conditions.join(" AND ")}
         ORDER BY is_demo ASC, created_at DESC, id DESC`,
        params
      );

      return res.status(200).json({
        success: true,
        categories: ALLOWED_MEMORY_CATEGORIES,
        memories: rows.map(formatMemory)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/mine", attachUser, requireAuth, async (req, res, next) => {
    try {
      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, title, description, product_slug,
                product_name, category, image_path, status, is_demo, reviewed_at, created_at
         FROM customer_memories
         WHERE user_id = ?
         ORDER BY created_at DESC, id DESC`,
        [req.user.id]
      );

      return res.status(200).json({
        success: true,
        memories: rows.map(formatMemory)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/:id", attachUser, async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid memory ID."
        });
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, title, description, product_slug,
                product_name, category, image_path, status, is_demo, reviewed_at, created_at
         FROM customer_memories
         WHERE id = ?
         LIMIT 1`,
        [id]
      );

      if (!rows.length) {
        return res.status(404).json({
          success: false,
          message: "Memory story not found."
        });
      }

      const memory = rows[0];
      const isOwner = req.user && memory.user_id === req.user.id;
      const isAdmin = req.user && req.user.role === "admin";
      if (memory.status !== "approved" && !isOwner && !isAdmin) {
        return res.status(404).json({
          success: false,
          message: "Memory story not found."
        });
      }

      return res.status(200).json({
        success: true,
        memory: formatMemory(memory)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/", attachUser, requireAuth, uploadSingleImage("photo"), async (req, res, next) => {
    try {
      const title = String(req.body?.title || "").trim();
      const description = String(req.body?.description || "").trim();
      const category = String(req.body?.category || "").trim();
      const productSlug = String(req.body?.productSlug || "").trim();
      let productName = String(req.body?.productName || "").trim();

      if (title.length < 3 || title.length > 160) {
        return res.status(400).json({
          success: false,
          message: "Please enter a memory title (3 to 160 characters)."
        });
      }

      if (description.length < 10 || description.length > 1500) {
        return res.status(400).json({
          success: false,
          message: "Please share a short memory description (10 to 1500 characters)."
        });
      }

      if (!ALLOWED_MEMORY_CATEGORIES.includes(category)) {
        return res.status(400).json({
          success: false,
          message: "Please select a valid memory category."
        });
      }

      if (!productSlug) {
        return res.status(400).json({
          success: false,
          message: "Please select the product or collection you purchased."
        });
      }

      const [products] = await pool.query(
        "SELECT name FROM products WHERE slug = ? AND is_active = 1 LIMIT 1",
        [productSlug]
      );
      if (!products.length) {
        return res.status(400).json({
          success: false,
          message: "Selected product or collection was not found."
        });
      }
      productName = products[0].name;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please upload a photograph for your memory."
        });
      }

      const imagePath = saveValidatedImage(req.file, "memories");

      const [result] = await pool.query(
        `INSERT INTO customer_memories (
           user_id, customer_name, title, description, product_slug, product_name,
           category, image_path, status, is_demo
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0)`,
        [
          req.user.id,
          req.user.name,
          title,
          description,
          productSlug,
          productName,
          category,
          imagePath
        ]
      );

      return res.status(201).json({
        success: true,
        message: "Thank you! Your memory has been submitted and is awaiting admin approval.",
        memory: {
          id: result.insertId,
          userId: req.user.id,
          customerName: req.user.name,
          title,
          description,
          productSlug,
          productName,
          category,
          imagePath,
          status: "pending",
          isDemo: false
        }
      });
    } catch (error) {
      if (error.status === 400) {
        return res.status(400).json({
          success: false,
          message: error.message
        });
      }
      return next(error);
    }
  });

  return router;
}

module.exports = { createMemoriesRoutes, formatMemory, ALLOWED_MEMORY_CATEGORIES };
