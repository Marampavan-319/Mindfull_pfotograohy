const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
const UPLOADS_ROOT = path.resolve(__dirname, "..", "uploads");

function detectImageExtension(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return ".jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return ".png";
  }

  // WEBP: "RIFF" .... "WEBP"
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }

  return null;
}

const memoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: 1
  },
  fileFilter(req, file, cb) {
    if (!ALLOWED_MIME_TYPES.has((file.mimetype || "").toLowerCase())) {
      const err = new Error("Only JPG, PNG, and WebP images are allowed.");
      err.status = 400;
      return cb(err);
    }
    return cb(null, true);
  }
});

function uploadSingleImage(fieldName) {
  const middleware = memoryUpload.single(fieldName);
  return (req, res, next) => {
    middleware(req, res, (err) => {
      if (!err) return next();
      if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "Uploaded image must be 5 MB or smaller."
        });
      }
      return res.status(err.status || 400).json({
        success: false,
        message: err.message || "Invalid image upload."
      });
    });
  };
}

const multiUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: 6
  },
  fileFilter(req, file, cb) {
    if (!ALLOWED_MIME_TYPES.has((file.mimetype || "").toLowerCase())) {
      const err = new Error("Only JPG, PNG, and WebP images are allowed.");
      err.status = 400;
      return cb(err);
    }
    return cb(null, true);
  }
});

function uploadMultipleImages(fieldName, maxCount = 6) {
  const middleware = multiUpload.array(fieldName, maxCount);
  return (req, res, next) => {
    middleware(req, res, (err) => {
      if (!err) return next();
      if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "Each uploaded image must be 5 MB or smaller."
        });
      }
      if (err instanceof multer.MulterError && err.code === "LIMIT_UNEXPECTED_FILE") {
        return res.status(400).json({
          success: false,
          message: `You can upload up to ${maxCount} photographs at a time.`
        });
      }
      return res.status(err.status || 400).json({
        success: false,
        message: err.message || "Invalid image upload."
      });
    });
  };
}

function saveValidatedImage(file, subfolder) {
  if (!file || !file.buffer) return null;
  const ext = detectImageExtension(file.buffer);
  if (!ext) {
    const err = new Error("The uploaded file is not a valid JPG, PNG, or WebP image.");
    err.status = 400;
    throw err;
  }

  const safeFolder = String(subfolder || "misc").replace(/[^a-z0-9_-]/gi, "");
  const targetDir = path.join(UPLOADS_ROOT, safeFolder);
  fs.mkdirSync(targetDir, { recursive: true });

  const fileName = `${crypto.randomBytes(16).toString("hex")}${ext}`;
  const absolutePath = path.join(targetDir, fileName);
  fs.writeFileSync(absolutePath, file.buffer);

  return `uploads/${safeFolder}/${fileName}`;
}

function deleteUploadedFile(publicPath) {
  if (!publicPath || typeof publicPath !== "string") return;
  const cleaned = publicPath.replace(/^\/+/, "");
  if (!cleaned.startsWith("uploads/")) return;

  const resolved = path.resolve(__dirname, "..", cleaned);
  if (!resolved.startsWith(UPLOADS_ROOT + path.sep)) return;

  try {
    if (fs.existsSync(resolved)) {
      fs.unlinkSync(resolved);
    }
  } catch {
    // Ignore cleanup errors if file was already removed.
  }
}

module.exports = {
  MAX_UPLOAD_BYTES,
  UPLOADS_ROOT,
  detectImageExtension,
  uploadSingleImage,
  uploadMultipleImages,
  saveValidatedImage,
  deleteUploadedFile
};
