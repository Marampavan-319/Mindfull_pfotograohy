const express = require("express");
const {
  FRAME_SHAPES,
  FRAME_SIZES,
  FRAME_STYLES,
  BORDER_STYLES,
  LAYOUT_OPTIONS,
  BACKGROUND_TYPES,
  DECORATION_PACK_PRICE,
  calculateCustomDesignPrice
} = require("../utils/customPricing");
const {
  uploadSingleImage,
  uploadMultipleImages,
  saveValidatedImage,
  deleteUploadedFile
} = require("../utils/upload");

function parseConfig(raw) {
  if (raw && typeof raw === "object") return raw;
  if (typeof raw === "string" && raw.trim()) {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  return {};
}

function buildCustomSummary(row, config) {
  const pricing = calculateCustomDesignPrice({
    frameShape: row.frame_shape,
    frameSize: row.frame_size,
    frameStyle: row.frame_style,
    borderStyle: row.border_style,
    layoutId: row.layout_id,
    backgroundType: row.background_type,
    stickers: config.stickers || []
  });

  if (!pricing.valid) return [];

  const summary = [
    `Frame: ${pricing.options.style.label} (${pricing.options.shape.label})`,
    `Size: ${pricing.options.size.label}`,
    `Border: ${pricing.options.border.label}`,
    `Layout: ${pricing.options.layout.label} (${(config.photos || []).length} photo${(config.photos || []).length === 1 ? "" : "s"})`,
    `Background: ${config.backgroundLabel || pricing.options.bgType.label}`
  ];

  if (Array.isArray(config.texts) && config.texts.length) {
    summary.push(`Text: ${config.texts.map((t) => `"${t.text}"`).slice(0, 2).join(", ")}`);
  }
  if (Array.isArray(config.stickers) && config.stickers.length) {
    summary.push(`Decorations: ${config.stickers.length} accent(s)`);
  }

  return summary;
}

function formatCustomDesign(row) {
  const config = parseConfig(row.design_config_json);
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    frameStyle: row.frame_style,
    frameShape: row.frame_shape,
    frameSize: row.frame_size,
    borderStyle: row.border_style,
    backgroundType: row.background_type,
    backgroundValue: row.background_value,
    layoutId: row.layout_id,
    config,
    summary: buildCustomSummary(row, config),
    previewImagePath: row.preview_image_path || null,
    unitPrice: Number(row.unit_price),
    priceLabel: `₹${Number(row.unit_price).toLocaleString("en-IN")}`,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function sanitizeArray(arr, maxLen) {
  return Array.isArray(arr) ? arr.slice(0, maxLen) : [];
}

function sanitizeDesignInput(rawBody) {
  let payload = rawBody;
  if (rawBody && typeof rawBody.payload === "string") {
    try {
      payload = JSON.parse(rawBody.payload);
    } catch {
      payload = {};
    }
  }

  const title = String(payload?.title || "My Custom Memory").trim().slice(0, 160) || "My Custom Memory";
  const frameStyle = String(payload?.frameStyle || "").trim();
  const frameShape = String(payload?.frameShape || "").trim();
  const frameSize = String(payload?.frameSize || "").trim();
  const borderStyle = String(payload?.borderStyle || "").trim();
  const backgroundType = String(payload?.backgroundType || "").trim();
  const backgroundValue = String(payload?.backgroundValue || "#F7F5EF").trim().slice(0, 160);
  const backgroundLabel = String(payload?.backgroundLabel || "").trim().slice(0, 100);
  const layoutId = String(payload?.layoutId || "").trim();

  const photos = sanitizeArray(payload?.photos, 6).map((p, idx) => ({
    photoId: p.photoId ? Number(p.photoId) : null,
    imagePath: String(p.imagePath || "").trim().slice(0, 500),
    slotIndex: Number.isInteger(Number(p.slotIndex)) ? Number(p.slotIndex) : idx,
    x: Number.isFinite(Number(p.x)) ? Number(p.x) : 50,
    y: Number.isFinite(Number(p.y)) ? Number(p.y) : 50,
    scale: Number.isFinite(Number(p.scale)) ? Math.min(3, Math.max(0.25, Number(p.scale))) : 1,
    rotation: Number.isFinite(Number(p.rotation)) ? Number(p.rotation) % 360 : 0,
    cropX: Number.isFinite(Number(p.cropX)) ? Math.min(100, Math.max(0, Number(p.cropX))) : 50,
    cropY: Number.isFinite(Number(p.cropY)) ? Math.min(100, Math.max(0, Number(p.cropY))) : 50,
    cropZoom: Number.isFinite(Number(p.cropZoom)) ? Math.min(3, Math.max(1, Number(p.cropZoom))) : 1,
    aspect: String(p.aspect || "original").slice(0, 20)
  })).filter((p) => p.imagePath.startsWith("uploads/") || p.imagePath.startsWith("assets/"));

  const texts = sanitizeArray(payload?.texts, 8).map((t) => ({
    id: String(t.id || "").slice(0, 40),
    text: String(t.text || "").trim().slice(0, 180),
    font: String(t.font || "Playfair Display").slice(0, 60),
    size: Number.isFinite(Number(t.size)) ? Math.min(72, Math.max(12, Number(t.size))) : 24,
    color: String(t.color || "#18382D").slice(0, 30),
    x: Number.isFinite(Number(t.x)) ? Number(t.x) : 50,
    y: Number.isFinite(Number(t.y)) ? Number(t.y) : 82
  })).filter((t) => t.text.length > 0);

  const stickers = sanitizeArray(payload?.stickers, 12).map((s) => ({
    id: String(s.id || "").slice(0, 40),
    symbol: String(s.symbol || "♡").slice(0, 12),
    label: String(s.label || "").slice(0, 40),
    color: String(s.color || "#E8873A").slice(0, 30),
    size: Number.isFinite(Number(s.size)) ? Math.min(84, Math.max(16, Number(s.size))) : 34,
    rotation: Number.isFinite(Number(s.rotation)) ? Number(s.rotation) % 360 : 0,
    x: Number.isFinite(Number(s.x)) ? Number(s.x) : 50,
    y: Number.isFinite(Number(s.y)) ? Number(s.y) : 20
  }));

  return {
    title,
    frameStyle,
    frameShape,
    frameSize,
    borderStyle,
    backgroundType,
    backgroundValue,
    backgroundLabel,
    layoutId,
    photos,
    texts,
    stickers
  };
}

function createCustomDesignsRoutes(pool, { attachUser, requireAuth }) {
  const router = express.Router();

  router.get("/options", (req, res) => {
    res.status(200).json({
      success: true,
      options: {
        frameShapes: FRAME_SHAPES,
        frameSizes: FRAME_SIZES,
        frameStyles: FRAME_STYLES,
        borderStyles: BORDER_STYLES,
        layoutOptions: LAYOUT_OPTIONS,
        backgroundTypes: BACKGROUND_TYPES,
        decorationPackPrice: DECORATION_PACK_PRICE
      }
    });
  });

  router.post("/price", (req, res) => {
    const clean = sanitizeDesignInput(req.body || {});
    const pricing = calculateCustomDesignPrice(clean);
    if (!pricing.valid) {
      return res.status(400).json({ success: false, message: pricing.message });
    }
    return res.status(200).json({
      success: true,
      unitPrice: pricing.unitPrice,
      priceLabel: pricing.priceLabel,
      breakdown: pricing.breakdown
    });
  });

  router.use(attachUser, requireAuth);

  router.get("/photos", async (req, res, next) => {
    try {
      const [rows] = await pool.query(
        `SELECT id, design_id, image_path, original_name, created_at
         FROM custom_design_photos
         WHERE user_id = ?
         ORDER BY created_at DESC, id DESC`,
        [req.user.id]
      );
      return res.status(200).json({
        success: true,
        photos: rows.map((row) => ({
          id: row.id,
          designId: row.design_id,
          imagePath: row.image_path,
          originalName: row.original_name,
          createdAt: row.created_at
        }))
      });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/photos", uploadMultipleImages("photos", 6), async (req, res, next) => {
    const savedPaths = [];
    try {
      const files = req.files || [];
      if (!files.length) {
        return res.status(400).json({
          success: false,
          message: "Please select at least one JPG, PNG, or WebP photograph."
        });
      }

      const uploaded = [];
      for (const file of files) {
        const imagePath = saveValidatedImage(file, "custom-designs");
        savedPaths.push(imagePath);
        const originalName = String(file.originalname || "photo").slice(0, 200);
        const [result] = await pool.query(
          "INSERT INTO custom_design_photos (user_id, design_id, image_path, original_name) VALUES (?, NULL, ?, ?)",
          [req.user.id, imagePath, originalName]
        );
        uploaded.push({
          id: result.insertId,
          imagePath,
          originalName
        });
      }

      return res.status(201).json({
        success: true,
        message: `${uploaded.length} photograph${uploaded.length === 1 ? "" : "s"} uploaded.`,
        photos: uploaded
      });
    } catch (error) {
      for (const p of savedPaths) {
        deleteUploadedFile(p);
      }
      if (error.status === 400) {
        return res.status(400).json({ success: false, message: error.message });
      }
      return next(error);
    }
  });

  router.get("/", async (req, res, next) => {
    try {
      const [rows] = await pool.query(
        `SELECT id, user_id, title, frame_style, frame_shape, frame_size,
                border_style, background_type, background_value, layout_id,
                design_config_json, preview_image_path, unit_price, status,
                created_at, updated_at
         FROM custom_designs
         WHERE user_id = ?
         ORDER BY updated_at DESC, id DESC`,
        [req.user.id]
      );
      return res.status(200).json({
        success: true,
        designs: rows.map(formatCustomDesign)
      });
    } catch (error) {
      return next(error);
    }
  });

  router.get("/:id", async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ success: false, message: "Invalid design ID." });
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, title, frame_style, frame_shape, frame_size,
                border_style, background_type, background_value, layout_id,
                design_config_json, preview_image_path, unit_price, status,
                created_at, updated_at
         FROM custom_designs
         WHERE id = ? AND user_id = ?
         LIMIT 1`,
        [id, req.user.id]
      );
      if (!rows.length) {
        return res.status(404).json({ success: false, message: "Saved design not found." });
      }

      return res.status(200).json({
        success: true,
        design: formatCustomDesign(rows[0])
      });
    } catch (error) {
      return next(error);
    }
  });

  router.post("/", uploadSingleImage("previewImage"), async (req, res, next) => {
    let newPreviewPath = null;
    try {
      const clean = sanitizeDesignInput(req.body || {});
      const pricing = calculateCustomDesignPrice(clean);
      if (!pricing.valid) {
        return res.status(400).json({ success: false, message: pricing.message });
      }

      if (req.file) {
        newPreviewPath = saveValidatedImage(req.file, "custom-previews");
      }

      const configJson = JSON.stringify({
        backgroundLabel: clean.backgroundLabel,
        photos: clean.photos,
        texts: clean.texts,
        stickers: clean.stickers
      });

      const [result] = await pool.query(
        `INSERT INTO custom_designs (
           user_id, title, frame_style, frame_shape, frame_size, border_style,
           background_type, background_value, layout_id, design_config_json,
           preview_image_path, unit_price, status
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')`,
        [
          req.user.id,
          clean.title,
          clean.frameStyle,
          clean.frameShape,
          clean.frameSize,
          clean.borderStyle,
          clean.backgroundType,
          clean.backgroundValue,
          clean.layoutId,
          configJson,
          newPreviewPath,
          pricing.unitPrice
        ]
      );

      const designId = result.insertId;
      for (const photo of clean.photos) {
        if (photo.photoId) {
          await pool.query(
            "UPDATE custom_design_photos SET design_id = ? WHERE id = ? AND user_id = ?",
            [designId, photo.photoId, req.user.id]
          );
        }
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, title, frame_style, frame_shape, frame_size,
                border_style, background_type, background_value, layout_id,
                design_config_json, preview_image_path, unit_price, status,
                created_at, updated_at
         FROM custom_designs WHERE id = ? LIMIT 1`,
        [designId]
      );

      return res.status(201).json({
        success: true,
        message: "Custom memory design saved.",
        design: formatCustomDesign(rows[0]),
        breakdown: pricing.breakdown
      });
    } catch (error) {
      if (newPreviewPath) deleteUploadedFile(newPreviewPath);
      if (error.status === 400) {
        return res.status(400).json({ success: false, message: error.message });
      }
      return next(error);
    }
  });

  router.put("/:id", uploadSingleImage("previewImage"), async (req, res, next) => {
    let newPreviewPath = null;
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ success: false, message: "Invalid design ID." });
      }

      const [existingRows] = await pool.query(
        "SELECT id, preview_image_path, status FROM custom_designs WHERE id = ? AND user_id = ? LIMIT 1",
        [id, req.user.id]
      );
      if (!existingRows.length) {
        return res.status(404).json({ success: false, message: "Saved design not found." });
      }

      const clean = sanitizeDesignInput(req.body || {});
      const pricing = calculateCustomDesignPrice(clean);
      if (!pricing.valid) {
        return res.status(400).json({ success: false, message: pricing.message });
      }

      let previewPath = existingRows[0].preview_image_path;
      if (req.file) {
        newPreviewPath = saveValidatedImage(req.file, "custom-previews");
        previewPath = newPreviewPath;
      }

      const configJson = JSON.stringify({
        backgroundLabel: clean.backgroundLabel,
        photos: clean.photos,
        texts: clean.texts,
        stickers: clean.stickers
      });

      const nowUtc = new Date().toISOString().slice(0, 19).replace("T", " ");
      await pool.query(
        `UPDATE custom_designs
         SET title = ?, frame_style = ?, frame_shape = ?, frame_size = ?, border_style = ?,
             background_type = ?, background_value = ?, layout_id = ?, design_config_json = ?,
             preview_image_path = ?, unit_price = ?, updated_at = ?
         WHERE id = ? AND user_id = ?`,
        [
          clean.title,
          clean.frameStyle,
          clean.frameShape,
          clean.frameSize,
          clean.borderStyle,
          clean.backgroundType,
          clean.backgroundValue,
          clean.layoutId,
          configJson,
          previewPath,
          pricing.unitPrice,
          nowUtc,
          id,
          req.user.id
        ]
      );

      if (newPreviewPath && existingRows[0].preview_image_path) {
        deleteUploadedFile(existingRows[0].preview_image_path);
      }

      const [rows] = await pool.query(
        `SELECT id, user_id, title, frame_style, frame_shape, frame_size,
                border_style, background_type, background_value, layout_id,
                design_config_json, preview_image_path, unit_price, status,
                created_at, updated_at
         FROM custom_designs WHERE id = ? LIMIT 1`,
        [id]
      );

      return res.status(200).json({
        success: true,
        message: "Custom memory design updated.",
        design: formatCustomDesign(rows[0]),
        breakdown: pricing.breakdown
      });
    } catch (error) {
      if (newPreviewPath) deleteUploadedFile(newPreviewPath);
      if (error.status === 400) {
        return res.status(400).json({ success: false, message: error.message });
      }
      return next(error);
    }
  });

  router.delete("/:id", async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ success: false, message: "Invalid design ID." });
      }

      const [rows] = await pool.query(
        "SELECT id, preview_image_path, status FROM custom_designs WHERE id = ? AND user_id = ? LIMIT 1",
        [id, req.user.id]
      );
      if (!rows.length) {
        return res.status(404).json({ success: false, message: "Saved design not found." });
      }

      if (rows[0].status === "ordered") {
        return res.status(409).json({
          success: false,
          message: "Designs attached to an order cannot be deleted."
        });
      }

      await pool.query("DELETE FROM cart_items WHERE user_id = ? AND custom_design_id = ?", [req.user.id, id]);
      await pool.query("DELETE FROM custom_designs WHERE id = ? AND user_id = ?", [id, req.user.id]);
      deleteUploadedFile(rows[0].preview_image_path);

      return res.status(200).json({
        success: true,
        message: "Saved design deleted."
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
}

module.exports = { createCustomDesignsRoutes, formatCustomDesign, buildCustomSummary };
