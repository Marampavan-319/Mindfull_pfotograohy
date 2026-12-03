require("dotenv").config();

const pool = require("../config/db");
const catalogProducts = require("./catalogData");
const { demoMemories, demoReviews } = require("./demoShowcase");

/**
 * Inserts or updates all catalogue products in the active database (SQLite or MySQL).
 */
async function seedProducts(dbPool = pool) {
  for (const product of catalogProducts) {
    const detailsJson = JSON.stringify(product.details || []);
    const [existing] = await dbPool.query(
      "SELECT id FROM products WHERE slug = ? LIMIT 1",
      [product.id]
    );

    if (existing.length) {
      await dbPool.query(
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
      await dbPool.query(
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

  return catalogProducts.length;
}

/**
 * Seeds clearly labelled demonstration memories and reviews when their tables are empty.
 */
async function seedDemoShowcase(dbPool = pool) {
  const [memCountRows] = await dbPool.query("SELECT COUNT(*) AS count FROM customer_memories");
  if (Number(memCountRows[0]?.count || 0) === 0) {
    for (const memory of demoMemories) {
      await dbPool.query(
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

  const [revCountRows] = await dbPool.query("SELECT COUNT(*) AS count FROM customer_reviews");
  if (Number(revCountRows[0]?.count || 0) === 0) {
    for (const review of demoReviews) {
      await dbPool.query(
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
}

if (require.main === module) {
  seedProducts()
    .then(async (count) => {
      await seedDemoShowcase();
      console.log(`Seeded ${count} MindFull Photography products and demo showcase (${pool.dialect}).`);
      await pool.end();
    })
    .catch((error) => {
      console.error("Failed to seed database:", error);
      process.exit(1);
    });
}

module.exports = { seedProducts, seedDemoShowcase };
