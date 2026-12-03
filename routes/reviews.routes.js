const express = require("express");
const { uploadSingleImage, saveValidatedImage } = require("../utils/upload");

function formatReview(row) {
  return {
    id: row.id,
    userId: row.user_id,
    customerName: row.customer_name,
    avatarUrl: row.avatar_url || null,
    productSlug: row.product_slug,
    productName: row.product_name,
    rating: Number(row.rating),
    reviewText: row.review_text,
    photoPath: row.photo_path || null,
    status: row.status,
    isDemo: Boolean(row.is_demo),
    reviewedAt: row.reviewed_at || null,
    createdAt: row.created_at
  };
}

function summarizeRatings(reviews) {
  const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;

  for (const review of reviews) {
    const rating = Math.min(5, Math.max(1, Number(review.rating) || 0));
    breakdown[rating] += 1;
    sum += rating;
  }

  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 ? Number((sum / totalReviews).toFixed(1)) : 0;

  return {
    averageRating,
    totalReviews,
    ratingBreakdown: breakdown
  };
}

function createReviewsRoutes(pool, { attachUser, requireAuth }) {
  const router = express.Router();

  router.get("/", async (req, res, next) => {
    try {
      const conditions = ["status = 'approved'"];
      const params = [];

      if (req.query.product) {
        conditions.push("product_slug = ?");
        params.push(String(req.query.product).trim());
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, avatar_url, product_slug, product_name,
                rating, review_text, photo_path, status, is_demo, reviewed_at, created_at
         FROM customer_reviews
         WHERE ${conditions.join(" AND ")}
         ORDER BY is_demo ASC, created_at DESC, id DESC`,
        params
      );

      const reviews = rows.map(formatReview);
      const summary = summarizeRatings(reviews);

      return res.status(200).json({
        success: true,
        ...summary,
        reviews
      });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/mine", attachUser, requireAuth, async (req, res, next) => {
    try {
      const [rows] = await pool.query(
        `SELECT id, user_id, customer_name, avatar_url, product_slug, product_name,
                rating, review_text, photo_path, status, is_demo, reviewed_at, created_at
         FROM customer_reviews
         WHERE user_id = ?
         ORDER BY created_at DESC, id DESC`,
        [req.user.id]
      );

      return res.status(200).json({
        success: true,
        reviews: rows.map(formatReview)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/", attachUser, requireAuth, uploadSingleImage("photo"), async (req, res, next) => {
    try {
      const productSlug = String(req.body?.productSlug || "").trim();
      const rating = Number(req.body?.rating);
      const reviewText = String(req.body?.reviewText || "").trim();

      if (!productSlug) {
        return res.status(400).json({
          success: false,
          message: "Please select the product you purchased."
        });
      }

      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          message: "Please select a rating between 1 and 5 stars."
        });
      }

      if (reviewText.length < 10 || reviewText.length > 1500) {
        return res.status(400).json({
          success: false,
          message: "Please write a review between 10 and 1500 characters."
        });
      }

      const [products] = await pool.query(
        "SELECT name FROM products WHERE slug = ? AND is_active = 1 LIMIT 1",
        [productSlug]
      );

      if (!products.length) {
        return res.status(400).json({
          success: false,
          message: "Selected product was not found."
        });
      }

      // Prevent duplicate reviews for the same product by the same customer (unless rejected).
      const [existing] = await pool.query(
        `SELECT id, status FROM customer_reviews
         WHERE user_id = ? AND product_slug = ? AND status != 'rejected'
         LIMIT 1`,
        [req.user.id, productSlug]
      );

      if (existing.length) {
        return res.status(409).json({
          success: false,
          message: "You have already submitted a review for this product."
        });
      }

      const productName = products[0].name;
      const photoPath = req.file ? saveValidatedImage(req.file, "reviews") : null;

      const [result] = await pool.query(
        `INSERT INTO customer_reviews (
           user_id, customer_name, avatar_url, product_slug, product_name,
           rating, review_text, photo_path, status, is_demo
         ) VALUES (?, ?, NULL, ?, ?, ?, ?, ?, 'pending', 0)`,
        [
          req.user.id,
          req.user.name,
          productSlug,
          productName,
          rating,
          reviewText,
          photoPath
        ]
      );

      return res.status(201).json({
        success: true,
        message: "Thank you! Your review has been submitted and is awaiting admin approval.",
        review: {
          id: result.insertId,
          userId: req.user.id,
          customerName: req.user.name,
          avatarUrl: null,
          productSlug,
          productName,
          rating,
          reviewText,
          photoPath,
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

module.exports = { createReviewsRoutes, formatReview, summarizeRatings };
