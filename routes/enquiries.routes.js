const express = require("express");

function createEnquiriesRoutes(pool, { attachUser, requireAuth }) {
  const router = express.Router();

  router.get("/", attachUser, requireAuth, async (req, res, next) => {
    try {
      const [rows] = await pool.query(
        `SELECT id, product_slug, product_name, customer_name, customer_email,
                customer_phone, message, status, created_at
         FROM enquiries
         WHERE user_id = ?
         ORDER BY created_at DESC, id DESC`,
        [req.user.id]
      );

      return res.status(200).json({
        success: true,
        enquiries: rows.map((row) => ({
          id: row.id,
          productSlug: row.product_slug,
          productName: row.product_name,
          customerName: row.customer_name,
          customerEmail: row.customer_email,
          customerPhone: row.customer_phone,
          message: row.message,
          status: row.status,
          createdAt: row.created_at
        }))
      });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/", attachUser, async (req, res, next) => {
    try {
      const productSlug = String(req.body?.productSlug || "").trim() || null;
      let productName = String(req.body?.productName || "").trim() || null;
      const customerName = String(req.body?.customerName || req.user?.name || "").trim();
      const customerEmail = String(req.body?.customerEmail || req.user?.email || "").trim().toLowerCase() || null;
      const customerPhone = String(req.body?.customerPhone || "").trim() || null;
      const message = String(req.body?.message || "").trim();

      if (!customerName || customerName.length > 120) {
        return res.status(400).json({
          success: false,
          message: "Please enter your name."
        });
      }

      if (!customerPhone && !customerEmail) {
        return res.status(400).json({
          success: false,
          message: "Please provide a phone number or email address."
        });
      }

      if (!message) {
        return res.status(400).json({
          success: false,
          message: "Please enter your enquiry message."
        });
      }

      if (productSlug && !productName) {
        const [products] = await pool.query(
          "SELECT name FROM products WHERE slug = ? LIMIT 1",
          [productSlug]
        );
        if (products.length) {
          productName = products[0].name;
        }
      }

      const [result] = await pool.query(
        `INSERT INTO enquiries (
           user_id, product_slug, product_name, customer_name,
           customer_email, customer_phone, message, status
         ) VALUES (?, ?, ?, ?, ?, ?, ?, 'new')`,
        [
          req.user?.id || null,
          productSlug,
          productName,
          customerName,
          customerEmail,
          customerPhone,
          message
        ]
      );

      return res.status(201).json({
        success: true,
        message: "Enquiry submitted successfully.",
        enquiry: {
          id: result.insertId,
          productSlug,
          productName,
          customerName,
          customerEmail,
          customerPhone,
          message,
          status: "new"
        }
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createEnquiriesRoutes };
