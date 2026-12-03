const crypto = require("crypto");
const express = require("express");
const { buildCustomSummary } = require("./customDesigns.routes");

function generateOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `MF-${datePart}-${randomPart}`;
}

function parseCustomOptions(raw) {
  if (!raw) return null;
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function createOrdersRoutes(pool, { attachUser, requireAuth }) {
  const router = express.Router();

  router.use(attachUser, requireAuth);

  router.get("/", async (req, res, next) => {
    try {
      const [orders] = await pool.query(
        `SELECT id, order_number, status, subtotal, shipping_amount, total_amount,
                has_unpriced_items, customer_name, customer_email, customer_phone,
                shipping_address, notes, created_at
         FROM orders
         WHERE user_id = ?
         ORDER BY created_at DESC, id DESC`,
        [req.user.id]
      );

      if (!orders.length) {
        return res.status(200).json({ success: true, orders: [] });
      }

      const orderIds = orders.map((order) => order.id);
      const placeholders = orderIds.map(() => "?").join(", ");
      const [items] = await pool.query(
        `SELECT order_id, product_id, custom_design_id, product_name, unit_price,
                price_label, custom_options_json, preview_image_path, quantity, line_total
         FROM order_items
         WHERE order_id IN (${placeholders})
         ORDER BY id ASC`,
        orderIds
      );

      const itemsByOrder = new Map();
      for (const item of items) {
        if (!itemsByOrder.has(item.order_id)) {
          itemsByOrder.set(item.order_id, []);
        }
        itemsByOrder.get(item.order_id).push({
          productId: item.product_id,
          customDesignId: item.custom_design_id || null,
          productName: item.product_name,
          unitPrice: Number(item.unit_price),
          priceLabel: item.price_label || `₹${Number(item.unit_price).toLocaleString("en-IN")}`,
          customOptions: parseCustomOptions(item.custom_options_json),
          previewImagePath: item.preview_image_path || null,
          quantity: Number(item.quantity),
          lineTotal: Number(item.line_total)
        });
      }

      const formatted = orders.map((order) => ({
        id: order.id,
        orderNumber: order.order_number,
        status: order.status,
        subtotal: Number(order.subtotal),
        shippingAmount: Number(order.shipping_amount),
        totalAmount: Number(order.total_amount),
        hasUnpricedItems: Boolean(order.has_unpriced_items),
        customerName: order.customer_name,
        customerEmail: order.customer_email,
        customerPhone: order.customer_phone || "",
        shippingAddress: order.shipping_address || "",
        notes: order.notes || "",
        createdAt: order.created_at,
        items: itemsByOrder.get(order.id) || []
      }));

      return res.status(200).json({ success: true, orders: formatted });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/", async (req, res, next) => {
    let conn;
    try {
      const customerName = String(req.body?.customerName || req.user.name || "").trim();
      const customerEmail = String(req.body?.customerEmail || req.user.email || "").trim().toLowerCase();
      const customerPhone = String(req.body?.customerPhone || "").trim();
      const shippingAddress = String(req.body?.shippingAddress || "").trim();
      const notes = String(req.body?.notes || "").trim();

      if (!customerName || customerName.length > 120) {
        return res.status(400).json({
          success: false,
          message: "Please enter your name."
        });
      }

      if (!customerPhone || customerPhone.length > 30) {
        return res.status(400).json({
          success: false,
          message: "Please enter your phone number."
        });
      }

      conn = await pool.getConnection();
      await conn.beginTransaction();

      const [productCartRows] = await conn.query(
        `SELECT ci.id AS cart_item_id, ci.quantity, p.id AS product_id, p.slug, p.name, p.price, p.price_label
         FROM cart_items ci
         INNER JOIN products p ON p.id = ci.product_id
         WHERE ci.user_id = ? AND ci.product_id IS NOT NULL AND p.is_active = 1
         ORDER BY ci.id ASC`,
        [req.user.id]
      );

      const [customCartRows] = await conn.query(
        `SELECT ci.id AS cart_item_id, ci.quantity, cd.id AS custom_design_id, cd.title,
                cd.frame_style, cd.frame_shape, cd.frame_size, cd.border_style,
                cd.background_type, cd.background_value, cd.layout_id,
                cd.design_config_json, cd.preview_image_path, cd.unit_price
         FROM cart_items ci
         INNER JOIN custom_designs cd ON cd.id = ci.custom_design_id
         WHERE ci.user_id = ? AND ci.custom_design_id IS NOT NULL
         ORDER BY ci.id ASC`,
        [req.user.id]
      );

      if (!productCartRows.length && !customCartRows.length) {
        await conn.rollback();
        return res.status(400).json({
          success: false,
          message: "Your bag is empty. Add items before creating an order enquiry."
        });
      }

      let subtotal = 0;
      let hasUnpricedItems = false;

      const productItems = productCartRows.map((row) => {
        const unitPrice = row.price === null || row.price === undefined ? 0 : Number(row.price);
        if (row.price === null || row.price === undefined) {
          hasUnpricedItems = true;
        }
        const quantity = Number(row.quantity);
        const lineTotal = unitPrice * quantity;
        subtotal += lineTotal;
        return {
          cartItemId: row.cart_item_id,
          productId: row.product_id,
          customDesignId: null,
          slug: row.slug,
          productName: row.name,
          unitPrice,
          priceLabel: row.price_label || `₹${unitPrice.toLocaleString("en-IN")}`,
          customOptions: null,
          previewImagePath: null,
          quantity,
          lineTotal
        };
      });

      const customItems = customCartRows.map((row) => {
        const unitPrice = Number(row.unit_price || 0);
        const quantity = Number(row.quantity);
        const lineTotal = unitPrice * quantity;
        subtotal += lineTotal;

        let config = {};
        try {
          config = typeof row.design_config_json === "string"
            ? JSON.parse(row.design_config_json)
            : (row.design_config_json || {});
        } catch {
          config = {};
        }

        const summary = buildCustomSummary(row, config);
        return {
          cartItemId: row.cart_item_id,
          productId: null,
          customDesignId: row.custom_design_id,
          slug: `custom-${row.custom_design_id}`,
          productName: `${row.title} (Custom Memory)`,
          unitPrice,
          priceLabel: `₹${unitPrice.toLocaleString("en-IN")}`,
          customOptions: {
            summary,
            frameStyle: row.frame_style,
            frameShape: row.frame_shape,
            frameSize: row.frame_size,
            borderStyle: row.border_style,
            backgroundType: row.background_type,
            layoutId: row.layout_id
          },
          previewImagePath: row.preview_image_path || config.photos?.[0]?.imagePath || null,
          quantity,
          lineTotal
        };
      });

      const orderItemsData = [...productItems, ...customItems].sort((a, b) => a.cartItemId - b.cartItemId);

      const shippingAmount = 0;
      const totalAmount = subtotal + shippingAmount;
      const orderNumber = generateOrderNumber();

      const [orderResult] = await conn.query(
        `INSERT INTO orders (
           user_id, order_number, status, subtotal, shipping_amount, total_amount,
           has_unpriced_items, customer_name, customer_email, customer_phone,
           shipping_address, notes
         ) VALUES (?, ?, 'pending', ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          req.user.id,
          orderNumber,
          subtotal,
          shippingAmount,
          totalAmount,
          hasUnpricedItems ? 1 : 0,
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress || null,
          notes || null
        ]
      );

      const orderId = orderResult.insertId;

      for (const item of orderItemsData) {
        await conn.query(
          `INSERT INTO order_items (
             order_id, product_id, custom_design_id, product_name, unit_price,
             price_label, custom_options_json, preview_image_path, quantity, line_total
           ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            orderId,
            item.productId,
            item.customDesignId,
            item.productName,
            item.unitPrice,
            item.priceLabel,
            item.customOptions ? JSON.stringify(item.customOptions) : null,
            item.previewImagePath,
            item.quantity,
            item.lineTotal
          ]
        );

        if (item.customDesignId) {
          await conn.query(
            "UPDATE custom_designs SET status = 'ordered' WHERE id = ? AND user_id = ?",
            [item.customDesignId, req.user.id]
          );
        }
      }

      await conn.query("DELETE FROM cart_items WHERE user_id = ?", [req.user.id]);
      await conn.commit();

      return res.status(201).json({
        success: true,
        message: "Order enquiry saved successfully.",
        order: {
          id: orderId,
          orderNumber,
          status: "pending",
          subtotal,
          shippingAmount,
          totalAmount,
          hasUnpricedItems,
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress,
          notes,
          items: orderItemsData
        }
      });
    } catch (error) {
      if (conn) {
        try {
          await conn.rollback();
        } catch {
          // Ignore rollback failure when connection is already closed.
        }
      }
      return next(error);
    } finally {
      if (conn) conn.release();
    }
  });

  return router;
}

module.exports = { createOrdersRoutes };
