const express = require("express");
const { formatProduct } = require("./products.routes");
const { formatCustomDesign } = require("./customDesigns.routes");

function parseCustomDesignId(slug) {
  const match = /^custom-(\d+)$/.exec(String(slug || "").trim());
  return match ? Number(match[1]) : null;
}

async function fetchUserCart(pool, userId) {
  const [productRows] = await pool.query(
    `SELECT ci.id AS cart_item_id, ci.quantity, ci.created_at AS added_at,
            p.id, p.slug, p.name, p.description, p.category, p.product_type,
            p.product_group, p.price, p.price_label, p.details_json, p.image_url
     FROM cart_items ci
     INNER JOIN products p ON p.id = ci.product_id
     WHERE ci.user_id = ? AND ci.product_id IS NOT NULL AND p.is_active = 1`,
    [userId]
  );

  const [customRows] = await pool.query(
    `SELECT ci.id AS cart_item_id, ci.quantity, ci.created_at AS added_at,
            cd.id, cd.user_id, cd.title, cd.frame_style, cd.frame_shape, cd.frame_size,
            cd.border_style, cd.background_type, cd.background_value, cd.layout_id,
            cd.design_config_json, cd.preview_image_path, cd.unit_price, cd.status,
            cd.created_at, cd.updated_at
     FROM cart_items ci
     INNER JOIN custom_designs cd ON cd.id = ci.custom_design_id
     WHERE ci.user_id = ? AND ci.custom_design_id IS NOT NULL`,
    [userId]
  );

  const productItems = productRows.map((row) => ({
    cartItemId: row.cart_item_id,
    kind: "product",
    id: row.slug,
    quantity: Number(row.quantity),
    product: formatProduct(row)
  }));

  const customItems = customRows.map((row) => {
    const design = formatCustomDesign(row);
    const firstPhoto = design.config?.photos?.[0]?.imagePath || null;
    return {
      cartItemId: row.cart_item_id,
      kind: "custom_design",
      customDesignId: design.id,
      id: `custom-${design.id}`,
      quantity: Number(row.quantity),
      product: {
        id: `custom-${design.id}`,
        customDesignId: design.id,
        category: "custom-memory",
        type: "custom",
        name: design.title,
        price: design.unitPrice,
        priceLabel: design.priceLabel,
        description: design.summary.join(" · "),
        details: design.summary,
        image: design.previewImagePath || firstPhoto || "assets/images/hero-keepsakes.jpg",
        customSummary: design.summary
      }
    };
  });

  const items = [...productItems, ...customItems].sort((a, b) => a.cartItemId - b.cartItemId);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price == null ? 0 : item.product.price * item.quantity),
    0
  );
  const hasUnpricedItems = items.some((item) => item.product.price == null);

  return { items, itemCount, subtotal, hasUnpricedItems };
}

function createCartRoutes(pool, { attachUser, requireAuth }) {
  const router = express.Router();

  router.use(attachUser, requireAuth);

  router.get("/", async (req, res, next) => {
    try {
      const cart = await fetchUserCart(pool, req.user.id);
      return res.status(200).json({ success: true, ...cart });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      const productSlug = String(req.body?.productId || "").trim();
      const bodyCustomId = req.body?.customDesignId !== undefined ? Number(req.body.customDesignId) : null;
      const customDesignId = bodyCustomId || parseCustomDesignId(productSlug);
      const rawQuantity = req.body?.quantity === undefined ? 1 : Number(req.body.quantity);

      if (!Number.isInteger(rawQuantity) || rawQuantity < 1 || rawQuantity > 99) {
        return res.status(400).json({
          success: false,
          message: "Quantity must be an integer between 1 and 99."
        });
      }

      if (customDesignId) {
        if (!Number.isInteger(customDesignId) || customDesignId < 1) {
          return res.status(400).json({ success: false, message: "Invalid custom design ID." });
        }

        const [designs] = await pool.query(
          "SELECT id FROM custom_designs WHERE id = ? AND user_id = ? LIMIT 1",
          [customDesignId, req.user.id]
        );
        if (!designs.length) {
          return res.status(404).json({ success: false, message: "Custom design not found." });
        }

        const [existing] = await pool.query(
          "SELECT id, quantity FROM cart_items WHERE user_id = ? AND custom_design_id = ? LIMIT 1",
          [req.user.id, customDesignId]
        );

        if (existing.length) {
          const nextQuantity = Math.min(99, Number(existing[0].quantity) + rawQuantity);
          await pool.query("UPDATE cart_items SET quantity = ? WHERE id = ?", [nextQuantity, existing[0].id]);
        } else {
          await pool.query(
            "INSERT INTO cart_items (user_id, product_id, custom_design_id, quantity) VALUES (?, NULL, ?, ?)",
            [req.user.id, customDesignId, rawQuantity]
          );
        }

        await pool.query(
          "UPDATE custom_designs SET status = 'in_cart' WHERE id = ? AND user_id = ? AND status = 'draft'",
          [customDesignId, req.user.id]
        );

        const cart = await fetchUserCart(pool, req.user.id);
        return res.status(200).json({
          success: true,
          message: "Custom memory added to bag.",
          ...cart
        });
      }

      if (!productSlug) {
        return res.status(400).json({
          success: false,
          message: "Product ID is required."
        });
      }

      const [products] = await pool.query(
        "SELECT id FROM products WHERE slug = ? AND is_active = 1 LIMIT 1",
        [productSlug]
      );

      if (!products.length) {
        return res.status(404).json({
          success: false,
          message: "Product not found."
        });
      }

      const productId = products[0].id;
      const [existing] = await pool.query(
        "SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ? LIMIT 1",
        [req.user.id, productId]
      );

      if (existing.length) {
        const nextQuantity = Math.min(99, Number(existing[0].quantity) + rawQuantity);
        await pool.query(
          "UPDATE cart_items SET quantity = ? WHERE id = ?",
          [nextQuantity, existing[0].id]
        );
      } else {
        await pool.query(
          "INSERT INTO cart_items (user_id, product_id, custom_design_id, quantity) VALUES (?, ?, NULL, ?)",
          [req.user.id, productId, rawQuantity]
        );
      }

      const cart = await fetchUserCart(pool, req.user.id);
      return res.status(200).json({
        success: true,
        message: "Added to bag.",
        ...cart
      });
    } catch (error) {
      return next(error);
    }
  });

  router.patch("/:slug", async (req, res, next) => {
    try {
      const productSlug = String(req.params.slug || "").trim();
      const quantity = Number(req.body?.quantity);
      const customDesignId = parseCustomDesignId(productSlug);

      if (!Number.isInteger(quantity) || quantity < 0 || quantity > 99) {
        return res.status(400).json({
          success: false,
          message: "Quantity must be an integer between 0 and 99."
        });
      }

      if (customDesignId) {
        if (quantity === 0) {
          await pool.query(
            "DELETE FROM cart_items WHERE user_id = ? AND custom_design_id = ?",
            [req.user.id, customDesignId]
          );
        } else {
          const [existing] = await pool.query(
            "SELECT id FROM cart_items WHERE user_id = ? AND custom_design_id = ? LIMIT 1",
            [req.user.id, customDesignId]
          );
          if (!existing.length) {
            return res.status(404).json({ success: false, message: "Custom design not in bag." });
          }
          await pool.query("UPDATE cart_items SET quantity = ? WHERE id = ?", [quantity, existing[0].id]);
        }

        const cart = await fetchUserCart(pool, req.user.id);
        return res.status(200).json({ success: true, ...cart });
      }

      const [products] = await pool.query(
        "SELECT id FROM products WHERE slug = ? AND is_active = 1 LIMIT 1",
        [productSlug]
      );

      if (!products.length) {
        return res.status(404).json({
          success: false,
          message: "Product not found."
        });
      }

      const productId = products[0].id;
      if (quantity === 0) {
        await pool.query(
          "DELETE FROM cart_items WHERE user_id = ? AND product_id = ?",
          [req.user.id, productId]
        );
      } else {
        const [existing] = await pool.query(
          "SELECT id FROM cart_items WHERE user_id = ? AND product_id = ? LIMIT 1",
          [req.user.id, productId]
        );
        if (existing.length) {
          await pool.query(
            "UPDATE cart_items SET quantity = ? WHERE id = ?",
            [quantity, existing[0].id]
          );
        } else {
          await pool.query(
            "INSERT INTO cart_items (user_id, product_id, custom_design_id, quantity) VALUES (?, ?, NULL, ?)",
            [req.user.id, productId, quantity]
          );
        }
      }

      const cart = await fetchUserCart(pool, req.user.id);
      return res.status(200).json({ success: true, ...cart });
    } catch (error) {
      return next(error);
    }
  });

  router.delete("/:slug", async (req, res, next) => {
    try {
      const productSlug = String(req.params.slug || "").trim();
      const customDesignId = parseCustomDesignId(productSlug);

      if (customDesignId) {
        await pool.query(
          "DELETE FROM cart_items WHERE user_id = ? AND custom_design_id = ?",
          [req.user.id, customDesignId]
        );
      } else {
        const [products] = await pool.query(
          "SELECT id FROM products WHERE slug = ? LIMIT 1",
          [productSlug]
        );

        if (products.length) {
          await pool.query(
            "DELETE FROM cart_items WHERE user_id = ? AND product_id = ?",
            [req.user.id, products[0].id]
          );
        }
      }

      const cart = await fetchUserCart(pool, req.user.id);
      return res.status(200).json({ success: true, ...cart });
    } catch (error) {
      return next(error);
    }
  });

  router.delete("/", async (req, res, next) => {
    try {
      await pool.query("DELETE FROM cart_items WHERE user_id = ?", [req.user.id]);
      return res.status(200).json({
        success: true,
        items: [],
        itemCount: 0,
        subtotal: 0,
        hasUnpricedItems: false
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createCartRoutes, fetchUserCart };
