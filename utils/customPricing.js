/**
 * Authoritative options and pricing catalog for the Custom Memory Creator.
 * Shared between backend price calculation and the frontend /api/custom-designs/options endpoint.
 */

const FRAME_SHAPES = [
  { id: "rectangle", label: "Classic Rectangle", price: 0 },
  { id: "square", label: "Modern Square", price: 0 },
  { id: "polaroid", label: "Retro Polaroid", price: 50 },
  { id: "arch", label: "Editorial Arch", price: 150 },
  { id: "circle", label: "Circular Medallion", price: 150 }
];

const FRAME_SIZES = [
  { id: "8x10", label: "8 × 10 in (Tabletop)", price: 499 },
  { id: "12x8", label: "12 × 8 in (Classic)", price: 649 },
  { id: "12x18", label: "12 × 18 in (Statement)", price: 899 },
  { id: "16x20", label: "16 × 20 in (Gallery)", price: 1299 }
];

const FRAME_STYLES = [
  { id: "frameless-canvas", label: "Frameless Gallery Edge", price: 0, frameColor: "transparent", frameWidth: 0 },
  { id: "minimal-black", label: "Matte Charcoal", price: 100, frameColor: "#1f2421", frameWidth: 16 },
  { id: "classic-oak", label: "Warm Natural Oak", price: 150, frameColor: "#b88958", frameWidth: 20 },
  { id: "walnut-heirloom", label: "Deep Walnut Wood", price: 220, frameColor: "#5c3b28", frameWidth: 22 },
  { id: "champagne-gold", label: "Brushed Champagne Gold", price: 280, frameColor: "#c9a664", frameWidth: 18 },
  { id: "polaroid-mount", label: "Keepsake Cream Mount", price: 120, frameColor: "#f8f4eb", frameWidth: 18 }
];

const BORDER_STYLES = [
  { id: "none", label: "Full-Bleed (No Border)", price: 0, matWidth: 0 },
  { id: "slim-mat", label: "Slim Cream Mat", price: 80, matWidth: 14 },
  { id: "wide-mat", label: "Wide Gallery Mat", price: 140, matWidth: 26 },
  { id: "double-gold", label: "Double Cream & Gold Trim", price: 200, matWidth: 24 }
];

const LAYOUT_OPTIONS = [
  { id: "single", label: "Single Portrait", slots: 1, price: 0 },
  { id: "duo-split", label: "Two-Photo Split", slots: 2, price: 80 },
  { id: "trio-story", label: "Three-Photo Trio", slots: 3, price: 120 },
  { id: "quad-grid", label: "Four-Photo Grid", slots: 4, price: 160 },
  { id: "collage-free", label: "Freeform Collage", slots: 6, price: 180 }
];

const BACKGROUND_TYPES = [
  { id: "solid", label: "Solid Colour", price: 0 },
  { id: "gradient", label: "Soft Gradient", price: 0 },
  { id: "pattern", label: "Artisan Pattern", price: 60 },
  { id: "theme", label: "Occasion Theme", price: 80 }
];

const DECORATION_PACK_PRICE = 40;

function findOption(list, id) {
  return list.find((item) => item.id === id) || null;
}

/**
 * Validates design options and computes the authoritative unit price and breakdown.
 */
function calculateCustomDesignPrice(input) {
  const shape = findOption(FRAME_SHAPES, input.frameShape);
  const size = findOption(FRAME_SIZES, input.frameSize);
  const style = findOption(FRAME_STYLES, input.frameStyle);
  const border = findOption(BORDER_STYLES, input.borderStyle);
  const layout = findOption(LAYOUT_OPTIONS, input.layoutId);
  const bgType = findOption(BACKGROUND_TYPES, input.backgroundType);

  if (!shape || !size || !style || !border || !layout || !bgType) {
    return { valid: false, message: "Invalid customisation option selected." };
  }

  const stickersCount = Array.isArray(input.stickers) ? input.stickers.length : 0;
  const decorPrice = stickersCount > 0 ? DECORATION_PACK_PRICE : 0;

  const breakdown = [
    { label: `Size: ${size.label}`, amount: size.price },
    { label: `Frame: ${style.label}`, amount: style.price },
    { label: `Shape: ${shape.label}`, amount: shape.price },
    { label: `Border: ${border.label}`, amount: border.price },
    { label: `Layout: ${layout.label}`, amount: layout.price },
    { label: `Background: ${bgType.label}`, amount: bgType.price }
  ];

  if (decorPrice > 0) {
    breakdown.push({ label: "Stickers & Decorative Accents", amount: decorPrice });
  }

  const unitPrice = breakdown.reduce((sum, item) => sum + item.amount, 0);

  return {
    valid: true,
    unitPrice,
    priceLabel: `₹${unitPrice.toLocaleString("en-IN")}`,
    breakdown,
    options: {
      shape,
      size,
      style,
      border,
      layout,
      bgType
    }
  };
}

module.exports = {
  FRAME_SHAPES,
  FRAME_SIZES,
  FRAME_STYLES,
  BORDER_STYLES,
  LAYOUT_OPTIONS,
  BACKGROUND_TYPES,
  DECORATION_PACK_PRICE,
  calculateCustomDesignPrice
};
