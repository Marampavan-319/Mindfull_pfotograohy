const express = require("express");

function parseDetails(rawDetails) {
  if (Array.isArray(rawDetails)) return rawDetails;
  if (typeof rawDetails === "string" && rawDetails.trim()) {
    try {
      const parsed = JSON.parse(rawDetails);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

function formatProduct(row) {
  return {
    dbId: row.id,
    id: row.slug,
    category: row.category,
    type: row.product_type || row.category,
    group: row.product_group || null,
    name: row.name,
    price: row.price === null || row.price === undefined ? null : Number(row.price),
    priceLabel: row.price_label || (row.price == null ? "Price to confirm" : `₹${Number(row.price).toLocaleString("en-IN")}`),
    description: row.description || "",
    details: parseDetails(row.details_json),
    image: row.image_url || ""
  };
}

function createProductsRoutes(pool) {
  const router = express.Router();

  router.get("/", async (req, res, next) => {
    try {
      const conditions = ["is_active = 1"];
      const params = [];

      if (req.query.category) {
        conditions.push("category = ?");
        params.push(String(req.query.category).trim().toLowerCase());
      }

      if (req.query.group) {
        conditions.push("product_group = ?");
        params.push(String(req.query.group).trim().toLowerCase());
      }

      const sql = `
        SELECT id, slug, name, description, category, product_type, product_group,
               price, price_label, details_json, image_url
        FROM products
        WHERE ${conditions.join(" AND ")}
        ORDER BY id ASC
      `;

      const [rows] = await pool.query(sql, params);
      return res.status(200).json({
        success: true,
        products: rows.map(formatProduct)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/:slug", async (req, res, next) => {
    try {
      const slug = String(req.params.slug || "").trim();
      const [rows] = await pool.query(
        `SELECT id, slug, name, description, category, product_type, product_group,
                price, price_label, details_json, image_url
         FROM products
         WHERE slug = ? AND is_active = 1
         LIMIT 1`,
        [slug]
      );

      if (!rows.length) {
        return res.status(404).json({
          success: false,
          message: "Product not found."
        });
      }

      return res.status(200).json({
        success: true,
        product: formatProduct(rows[0])
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createProductsRoutes, formatProduct };
