(function () {
  const BG_PRESETS = {
    solid: [
      { id: "#F7F5EF", label: "Warm Cream", css: "#F7F5EF" },
      { id: "#E4EDE5", label: "Botanical Sage", css: "#E4EDE5" },
      { id: "#FCE9E4", label: "Blush Coral", css: "#FCE9E4" },
      { id: "#18382D", label: "Deep Forest", css: "#18382D" },
      { id: "#202522", label: "Charcoal Ink", css: "#202522" },
      { id: "#FFF8EC", label: "Ivory Linen", css: "#FFF8EC" }
    ],
    gradient: [
      { id: "linear-gradient(135deg, #FFF5E4 0%, #F7D9C4 100%)", label: "Golden Sunset", css: "linear-gradient(135deg, #FFF5E4 0%, #F7D9C4 100%)" },
      { id: "linear-gradient(135deg, #E8F1E8 0%, #C7DBC9 100%)", label: "Botanical Dew", css: "linear-gradient(135deg, #E8F1E8 0%, #C7DBC9 100%)" },
      { id: "linear-gradient(135deg, #FDE8E4 0%, #F5C2BA 100%)", label: "Rosewood Mist", css: "linear-gradient(135deg, #FDE8E4 0%, #F5C2BA 100%)" },
      { id: "linear-gradient(135deg, #18382D 0%, #2E6450 100%)", label: "Emerald Dusk", css: "linear-gradient(135deg, #18382D 0%, #2E6450 100%)" },
      { id: "linear-gradient(135deg, #FDFBF7 0%, #E7DEC8 100%)", label: "Champagne Silk", css: "linear-gradient(135deg, #FDFBF7 0%, #E7DEC8 100%)" },
      { id: "linear-gradient(135deg, #FFF1D6 0%, #F4B988 100%)", label: "Apricot Glow", css: "linear-gradient(135deg, #FFF1D6 0%, #F4B988 100%)" }
    ],
    pattern: [
      { id: "pattern-linen", label: "Linen Weave", css: "repeating-linear-gradient(0deg, rgba(24,56,45,.04) 0 1px, transparent 1px 14px), repeating-linear-gradient(90deg, rgba(24,56,45,.04) 0 1px, transparent 1px 14px), #FAF7F0" },
      { id: "pattern-dots", label: "Warm Polka", css: "radial-gradient(rgba(232,135,58,.24) 2px, transparent 2px) 0 0 / 18px 18px, #FFFAF2" },
      { id: "pattern-stripes", label: "Editorial Stripes", css: "repeating-linear-gradient(45deg, rgba(201,107,39,.07) 0 10px, transparent 10px 22px), #F8F5EE" },
      { id: "pattern-sage-dots", label: "Sage Confetti", css: "radial-gradient(rgba(40,83,66,.18) 2px, transparent 2px) 0 0 / 20px 20px, #EFF5EF" }
    ],
    theme: [
      { id: "theme-anniversary", label: "Golden Anniversary", css: "radial-gradient(circle at top right, rgba(232,135,58,.22), transparent 55%), radial-gradient(circle at bottom left, rgba(201,166,100,.24), transparent 55%), #FFFDF7" },
      { id: "theme-birthday", label: "Birthday Sparkle", css: "radial-gradient(circle at 20% 20%, rgba(242,127,114,.25), transparent 45%), radial-gradient(circle at 80% 80%, rgba(232,135,58,.22), transparent 45%), #FFF9F3" },
      { id: "theme-campus", label: "Campus Nostalgia", css: "linear-gradient(160deg, #E8EFE9 0%, #F7F3E9 100%)" },
      { id: "theme-family", label: "Family Warmth", css: "linear-gradient(160deg, #FBF4EB 0%, #F2E4D4 100%)" }
    ]
  };

  const STICKERS = [
    { symbol: "♡", label: "Heart", color: "#F27F72" },
    { symbol: "✦", label: "Sparkle", color: "#E8873A" },
    { symbol: "✿", label: "Floral", color: "#C96B27" },
    { symbol: "★", label: "Star", color: "#E8873A" },
    { symbol: "◈", label: "Crest", color: "#285342" },
    { symbol: "🎓", label: "Grad Cap", color: "#18382D" },
    { symbol: "🎂", label: "Birthday", color: "#C96B27" },
    { symbol: "📷", label: "Camera", color: "#285342" }
  ];

  const DEFAULT_OPTIONS = {
    frameShapes: [
      { id: "rectangle", label: "Classic Rectangle", price: 0 },
      { id: "square", label: "Modern Square", price: 0 },
      { id: "polaroid", label: "Retro Polaroid", price: 50 },
      { id: "arch", label: "Editorial Arch", price: 150 },
      { id: "circle", label: "Circular Medallion", price: 150 }
    ],
    frameSizes: [
      { id: "8x10", label: "8 × 10 in (Tabletop)", price: 499 },
      { id: "12x8", label: "12 × 8 in (Classic)", price: 649 },
      { id: "12x18", label: "12 × 18 in (Statement)", price: 899 },
      { id: "16x20", label: "16 × 20 in (Gallery)", price: 1299 }
    ],
    frameStyles: [
      { id: "frameless-canvas", label: "Frameless Gallery Edge", price: 0, frameColor: "transparent", frameWidth: 0 },
      { id: "minimal-black", label: "Matte Charcoal", price: 100, frameColor: "#1f2421", frameWidth: 16 },
      { id: "classic-oak", label: "Warm Natural Oak", price: 150, frameColor: "#b88958", frameWidth: 20 },
      { id: "walnut-heirloom", label: "Deep Walnut Wood", price: 220, frameColor: "#5c3b28", frameWidth: 22 },
      { id: "champagne-gold", label: "Brushed Champagne Gold", price: 280, frameColor: "#c9a664", frameWidth: 18 },
      { id: "polaroid-mount", label: "Keepsake Cream Mount", price: 120, frameColor: "#f8f4eb", frameWidth: 18 }
    ],
    borderStyles: [
      { id: "none", label: "Full-Bleed (No Border)", price: 0, matWidth: 0 },
      { id: "slim-mat", label: "Slim Cream Mat", price: 80, matWidth: 14 },
      { id: "wide-mat", label: "Wide Gallery Mat", price: 140, matWidth: 26 },
      { id: "double-gold", label: "Double Cream & Gold Trim", price: 200, matWidth: 24 }
    ],
    layoutOptions: [
      { id: "single", label: "Single Portrait", slots: 1, price: 0 },
      { id: "duo-split", label: "Two-Photo Split", slots: 2, price: 80 },
      { id: "trio-story", label: "Three-Photo Trio", slots: 3, price: 120 },
      { id: "quad-grid", label: "Four-Photo Grid", slots: 4, price: 160 },
      { id: "collage-free", label: "Freeform Collage", slots: 6, price: 180 }
    ],
    backgroundTypes: [
      { id: "solid", label: "Solid Colour", price: 0 },
      { id: "gradient", label: "Soft Gradient", price: 0 },
      { id: "pattern", label: "Artisan Pattern", price: 60 },
      { id: "theme", label: "Occasion Theme", price: 80 }
    ],
    decorationPackPrice: 40
  };

  function createInitialState() {
    return {
      designId: null,
      title: "My Custom Memory",
      frameShape: "rectangle",
      frameSize: "12x8",
      frameStyle: "classic-oak",
      borderStyle: "slim-mat",
      backgroundType: "solid",
      backgroundValue: "#F7F5EF",
      backgroundLabel: "Warm Cream",
      layoutId: "duo-split",
      photos: [],
      texts: [
        {
          id: "txt-initial",
          text: "Our Favourite Moments",
          font: "Playfair Display",
          size: 24,
          color: "#18382D",
          x: 50,
          y: 88
        }
      ],
      stickers: []
    };
  }

  let catalogOptions = DEFAULT_OPTIONS;
  let state = createInitialState();
  let uploadedTray = []; // { id, imagePath, originalName, isLocalPreview }
  let selectedSelection = { type: null, index: -1 }; // type: 'photo' | 'text' | 'sticker'
  let activeStep = "frame";
  let historyPast = [];
  let historyFuture = [];
  let userAccount = null;

  function cloneState(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function pushHistory() {
    historyPast.push(cloneState(state));
    if (historyPast.length > 40) historyPast.shift();
    historyFuture = [];
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    const undoBtn = document.getElementById("undoBtn");
    const redoBtn = document.getElementById("redoBtn");
    if (undoBtn) undoBtn.disabled = historyPast.length === 0;
    if (redoBtn) redoBtn.disabled = historyFuture.length === 0;
  }

  function computePricing() {
    const find = (arr, id) => arr.find((i) => i.id === id) || arr[0];
    const shape = find(catalogOptions.frameShapes, state.frameShape);
    const size = find(catalogOptions.frameSizes, state.frameSize);
    const style = find(catalogOptions.frameStyles, state.frameStyle);
    const border = find(catalogOptions.borderStyles, state.borderStyle);
    const layout = find(catalogOptions.layoutOptions, state.layoutId);
    const bgType = find(catalogOptions.backgroundTypes, state.backgroundType);
    const decorPrice = state.stickers.length > 0 ? Number(catalogOptions.decorationPackPrice || 40) : 0;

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
    const unitPrice = breakdown.reduce((s, x) => s + x.amount, 0);
    return { unitPrice, breakdown, shape, size, style, border, layout, bgType };
  }

  function resolveBackgroundCss() {
    const list = BG_PRESETS[state.backgroundType] || [];
    const match = list.find((item) => item.id === state.backgroundValue);
    if (match) return match.css;
    if (state.backgroundType === "solid" || state.backgroundType === "gradient") {
      return state.backgroundValue || "#F7F5EF";
    }
    return list[0]?.css || "#F7F5EF";
  }

  function getSizeAspectRatio() {
    if (state.frameShape === "square" || state.frameShape === "circle") return "1 / 1";
    if (state.frameShape === "polaroid") return "4 / 4.8";
    if (state.frameSize === "8x10" || state.frameSize === "16x20") return "4 / 5";
    if (state.frameSize === "12x18") return "2 / 3";
    return "3 / 2";
  }

  function renderOptionChips(containerId, items, currentId, onSelect) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items.map((item) => `
      <button type="button" class="option-chip ${item.id === currentId ? "active" : ""}" data-option-id="${escapeHtml(item.id)}">
        ${escapeHtml(item.label)}
        ${item.price > 0 ? `<small>+₹${item.price}</small>` : item.id === currentId && containerId === "frameSizeOptions" ? `<small>₹${item.price}</small>` : containerId === "frameSizeOptions" ? `<small>₹${item.price}</small>` : ""}
      </button>
    `).join("");
    el.onclick = (e) => {
      const btn = e.target.closest("[data-option-id]");
      if (!btn) return;
      onSelect(btn.dataset.optionId);
    };
  }

  function renderBackgroundControls() {
    renderOptionChips("bgTypeOptions", catalogOptions.backgroundTypes, state.backgroundType, (nextType) => {
      pushHistory();
      state.backgroundType = nextType;
      const presets = BG_PRESETS[nextType] || [];
      if (presets.length) {
        state.backgroundValue = presets[0].id;
        state.backgroundLabel = presets[0].label;
      }
      renderControls();
      renderPreview();
    });

    const swatchGrid = document.getElementById("bgPresetSwatches");
    const customColorGroup = document.getElementById("customColorGroup");
    const presets = BG_PRESETS[state.backgroundType] || [];
    if (swatchGrid) {
      swatchGrid.innerHTML = presets.map((p) => `
        <button type="button" class="bg-swatch-btn ${state.backgroundValue === p.id ? "active" : ""}" data-bg-id="${escapeHtml(p.id)}" data-bg-label="${escapeHtml(p.label)}">
          <span class="bg-swatch-preview" style="background:${escapeHtml(p.css)};"></span>
          <span>${escapeHtml(p.label)}</span>
        </button>
      `).join("");
      swatchGrid.onclick = (e) => {
        const btn = e.target.closest("[data-bg-id]");
        if (!btn) return;
        pushHistory();
        state.backgroundValue = btn.dataset.bgId;
        state.backgroundLabel = btn.dataset.bgLabel;
        renderControls();
        renderPreview();
      };
    }

    if (customColorGroup) {
      customColorGroup.hidden = state.backgroundType !== "solid";
      const picker = document.getElementById("customBgColor");
      const hexSpan = document.getElementById("customBgColorHex");
      if (picker && /^#[0-9a-f]{6}$/i.test(state.backgroundValue)) {
        picker.value = state.backgroundValue;
      }
      if (hexSpan && state.backgroundType === "solid") {
        hexSpan.textContent = state.backgroundValue;
      }
    }
  }

  function renderUploadedTray() {
    const tray = document.getElementById("uploadedPhotosTray");
    if (!tray) return;
    if (!uploadedTray.length) {
      tray.innerHTML = '<p class="catalog-note" style="margin:0;">No photos uploaded yet. Upload 1 or more photos above to place them in your design.</p>';
      return;
    }
    tray.innerHTML = uploadedTray.map((photo, idx) => `
      <button type="button" class="tray-thumb" data-tray-idx="${idx}" title="Click to add or place in selected slot">
        <img src="${escapeHtml(photo.imagePath)}" alt="${escapeHtml(photo.originalName || "Uploaded photo")}">
        <span>Place #${idx + 1}</span>
      </button>
    `).join("");
  }

  function renderInspectors() {
    const photoInsp = document.getElementById("photoInspector");
    const textInsp = document.getElementById("textInspector");
    const stickerInsp = document.getElementById("stickerInspector");
    if (photoInsp) photoInsp.hidden = true;
    if (textInsp) textInsp.hidden = true;
    if (stickerInsp) stickerInsp.hidden = true;

    if (selectedSelection.type === "photo" && state.photos[selectedSelection.index]) {
      const p = state.photos[selectedSelection.index];
      photoInsp.hidden = false;
      document.getElementById("photoCropAspect").value = p.aspect || "original";
      document.getElementById("photoZoom").value = p.cropZoom || 1;
      document.getElementById("photoZoomVal").textContent = `${Number(p.cropZoom || 1).toFixed(1)}×`;
      document.getElementById("photoCropX").value = p.cropX ?? 50;
      document.getElementById("photoCropY").value = p.cropY ?? 50;
      document.getElementById("photoRotation").value = p.rotation || 0;
      document.getElementById("photoRotVal").textContent = `${Math.round(p.rotation || 0)}°`;
      document.getElementById("photoScale").value = p.scale || 1;
      document.getElementById("photoScaleVal").textContent = `${Math.round((p.scale || 1) * 100)}%`;
    } else if (selectedSelection.type === "text" && state.texts[selectedSelection.index]) {
      const t = state.texts[selectedSelection.index];
      textInsp.hidden = false;
      document.getElementById("editTextContent").value = t.text;
      document.getElementById("editTextFont").value = t.font;
      document.getElementById("editTextSize").value = t.size;
      document.getElementById("editTextSizeVal").textContent = `${t.size}px`;
      document.getElementById("editTextColor").value = t.color;
    } else if (selectedSelection.type === "sticker" && state.stickers[selectedSelection.index]) {
      const s = state.stickers[selectedSelection.index];
      stickerInsp.hidden = false;
      document.getElementById("editStickerSize").value = s.size;
      document.getElementById("editStickerSizeVal").textContent = `${s.size}px`;
      document.getElementById("editStickerRotation").value = s.rotation || 0;
      document.getElementById("editStickerRotVal").textContent = `${Math.round(s.rotation || 0)}°`;
      document.getElementById("editStickerColor").value = s.color;
    }
  }

  function renderPriceSummary() {
    const { unitPrice, breakdown } = computePricing();
    const badge = document.getElementById("livePriceBadge");
    const totalEl = document.getElementById("reviewTotalPrice");
    const listEl = document.getElementById("priceBreakdownList");

    if (badge) badge.textContent = `₹${unitPrice.toLocaleString("en-IN")}`;
    if (totalEl) totalEl.textContent = `₹${unitPrice.toLocaleString("en-IN")}`;
    if (listEl) {
      listEl.innerHTML = breakdown.map((item) => `
        <li><span>${escapeHtml(item.label)}</span><strong>₹${item.amount.toLocaleString("en-IN")}</strong></li>
      `).join("");
    }
  }

  function renderControls() {
    renderOptionChips("frameShapeOptions", catalogOptions.frameShapes, state.frameShape, (v) => {
      pushHistory();
      state.frameShape = v;
      renderControls();
      renderPreview();
    });
    renderOptionChips("frameSizeOptions", catalogOptions.frameSizes, state.frameSize, (v) => {
      pushHistory();
      state.frameSize = v;
      renderControls();
      renderPreview();
    });
    renderOptionChips("frameStyleOptions", catalogOptions.frameStyles, state.frameStyle, (v) => {
      pushHistory();
      state.frameStyle = v;
      renderControls();
      renderPreview();
    });
    renderOptionChips("borderStyleOptions", catalogOptions.borderStyles, state.borderStyle, (v) => {
      pushHistory();
      state.borderStyle = v;
      renderControls();
      renderPreview();
    });
    renderOptionChips("layoutOptions", catalogOptions.layoutOptions, state.layoutId, (v) => {
      pushHistory();
      state.layoutId = v;
      renderControls();
      renderPreview();
    });

    renderBackgroundControls();
    renderUploadedTray();
    renderInspectors();
    renderPriceSummary();
  }

  function getSlotAspectStyle(aspect) {
    if (aspect === "1:1") return "aspect-ratio:1/1;";
    if (aspect === "4:3") return "aspect-ratio:4/3;";
    if (aspect === "3:4") return "aspect-ratio:3/4;";
    return "";
  }

  function getGridStyles() {
    if (state.layoutId === "single") {
      return "display:grid;grid-template-columns:1fr;grid-template-rows:1fr;padding:10%;gap:10px;";
    }
    if (state.layoutId === "duo-split") {
      return "display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr;padding:9%;gap:12px;";
    }
    if (state.layoutId === "trio-story") {
      return "display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;padding:9%;gap:10px;";
    }
    if (state.layoutId === "quad-grid") {
      return "display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;padding:9%;gap:10px;";
    }
    return "display:block;";
  }

  function renderPreview() {
    const outer = document.getElementById("designFrameOuter");
    const mat = document.getElementById("designMatInner");
    const surface = document.getElementById("designCanvasSurface");
    if (!outer || !mat || !surface) return;

    const { style, border, layout } = computePricing();
    outer.style.aspectRatio = getSizeAspectRatio();

    // Shape styling
    if (state.frameShape === "circle") {
      outer.style.borderRadius = "50%";
      mat.style.borderRadius = "50%";
      surface.style.borderRadius = "50%";
    } else if (state.frameShape === "arch") {
      outer.style.borderRadius = "50% 50% 6px 6px / 34% 34% 6px 6px";
      mat.style.borderRadius = "50% 50% 4px 4px / 34% 34% 4px 4px";
      surface.style.borderRadius = "50% 50% 4px 4px / 34% 34% 4px 4px";
    } else {
      outer.style.borderRadius = "4px";
      mat.style.borderRadius = "2px";
      surface.style.borderRadius = "2px";
    }

    // Frame border
    if (style.frameWidth > 0) {
      outer.style.padding = `${style.frameWidth}px`;
      outer.style.background = style.frameColor;
      outer.style.boxShadow = "0 22px 45px rgba(23,27,25,.24), inset 0 0 0 1px rgba(0,0,0,.15)";
    } else {
      outer.style.padding = "0";
      outer.style.background = "transparent";
      outer.style.boxShadow = "0 18px 36px rgba(23,27,25,.14)";
    }

    // Mat / Border style
    if (state.frameShape === "polaroid") {
      mat.style.padding = "14px 14px 52px 14px";
      mat.style.background = "#FFFEFC";
      mat.style.border = border.id === "double-gold" ? "2px solid #c9a664" : "none";
    } else if (border.matWidth > 0) {
      mat.style.padding = `${border.matWidth}px`;
      mat.style.background = "#FAF6EC";
      mat.style.border = border.id === "double-gold" ? "2px solid #c9a664" : "1px solid #e6dfd2";
    } else {
      mat.style.padding = "0";
      mat.style.background = "transparent";
      mat.style.border = "none";
    }

    surface.style.background = resolveBackgroundCss();

    // Render photo slots or freeform collage
    let html = "";
    if (state.layoutId === "collage-free") {
      surface.setAttribute("style", `background:${resolveBackgroundCss()};${surface.style.borderRadius ? `border-radius:${surface.style.borderRadius};` : ""}`);
      html += state.photos.map((photo, idx) => {
        const isSelected = selectedSelection.type === "photo" && selectedSelection.index === idx;
        const wPct = Math.round(38 * (photo.scale || 1));
        return `
          <div class="design-collage-item ${isSelected ? "is-selected" : ""}"
               data-drag-kind="photo" data-idx="${idx}"
               style="left:${photo.x}%;top:${photo.y}%;width:${wPct}%;transform:translate(-50%,-50%) rotate(${photo.rotation || 0}deg);${getSlotAspectStyle(photo.aspect) || "aspect-ratio:4/3;"}">
            <img class="design-photo-img" src="${escapeHtml(photo.imagePath)}" alt="Custom memory photo ${idx + 1}"
                 style="object-position:${photo.cropX ?? 50}% ${photo.cropY ?? 50}%;transform:scale(${photo.cropZoom || 1});">
          </div>
        `;
      }).join("");
      if (!state.photos.length) {
        html += `<div style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;padding:24px;text-align:center;">
          <span class="design-slot-placeholder">Go to Step 3 (Photos) to upload &amp; place your photographs here</span>
        </div>`;
      }
    } else {
      const slotCount = layout.slots;
      let slotsHtml = "";
      for (let i = 0; i < slotCount; i++) {
        const photoIdx = state.photos.findIndex((p) => p.slotIndex === i);
        const photo = photoIdx >= 0 ? state.photos[photoIdx] : null;
        const isSelected = photo && selectedSelection.type === "photo" && selectedSelection.index === photoIdx;
        const spanStyle = state.layoutId === "trio-story" && i === 0 ? "grid-column:span 2;" : "";

        if (photo) {
          slotsHtml += `
            <div class="design-slot has-photo ${isSelected ? "is-selected" : ""}"
                 data-slot-idx="${i}" data-photo-idx="${photoIdx}" style="${spanStyle}">
              <img class="design-photo-img" src="${escapeHtml(photo.imagePath)}" alt="Custom memory slot ${i + 1}"
                   style="object-position:${photo.cropX ?? 50}% ${photo.cropY ?? 50}%;transform:scale(${(photo.cropZoom || 1) * (photo.scale || 1)}) rotate(${photo.rotation || 0}deg);">
            </div>
          `;
        } else {
          slotsHtml += `
            <div class="design-slot ${selectedSelection.type === "slot" && selectedSelection.index === i ? "is-selected" : ""}"
                 data-slot-idx="${i}" style="${spanStyle}">
              <span class="design-slot-placeholder">+ Photo ${i + 1}</span>
            </div>
          `;
        }
      }
      html += `<div style="width:100%;height:100%;box-sizing:border-box;${getGridStyles()}">${slotsHtml}</div>`;
    }

    // Text layers
    html += state.texts.map((t, idx) => {
      const isSelected = selectedSelection.type === "text" && selectedSelection.index === idx;
      return `
        <div class="design-text-layer ${isSelected ? "is-selected" : ""}"
             data-drag-kind="text" data-idx="${idx}"
             style="left:${t.x}%;top:${t.y}%;font-family:${escapeHtml(t.font)}, serif;font-size:${t.size}px;color:${escapeHtml(t.color)};">
          ${escapeHtml(t.text)}
        </div>
      `;
    }).join("");

    // Sticker layers
    html += state.stickers.map((s, idx) => {
      const isSelected = selectedSelection.type === "sticker" && selectedSelection.index === idx;
      return `
        <div class="design-sticker-layer ${isSelected ? "is-selected" : ""}"
             data-drag-kind="sticker" data-idx="${idx}"
             style="left:${s.x}%;top:${s.y}%;font-size:${s.size}px;color:${escapeHtml(s.color)};transform:translate(-50%,-50%) rotate(${s.rotation || 0}deg);">
          ${escapeHtml(s.symbol)}
        </div>
      `;
    }).join("");

    surface.innerHTML = html;
    renderPriceSummary();
  }

  function switchStep(stepName) {
    activeStep = stepName;
    document.querySelectorAll("[data-step]").forEach((btn) => {
      const active = btn.dataset.step === stepName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-pane]").forEach((pane) => {
      pane.hidden = pane.dataset.pane !== stepName;
    });
  }

  function assignPhotoToSlot(photoObj, targetSlotIndex = null) {
    pushHistory();
    if (state.layoutId === "collage-free") {
      if (state.photos.length >= 6) {
        state.photos.shift();
      }
      const offset = (state.photos.length % 4) * 10;
      state.photos.push({
        photoId: photoObj.id || null,
        imagePath: photoObj.imagePath,
        slotIndex: state.photos.length,
        x: 34 + offset,
        y: 36 + offset,
        scale: 1,
        rotation: 0,
        cropX: 50,
        cropY: 50,
        cropZoom: 1,
        aspect: "4:3"
      });
      selectedSelection = { type: "photo", index: state.photos.length - 1 };
    } else {
      const layout = catalogOptions.layoutOptions.find((l) => l.id === state.layoutId) || { slots: 1 };
      let slot = targetSlotIndex;
      if (slot === null || slot < 0 || slot >= layout.slots) {
        // Pick first empty slot, or replace slot 0
        slot = 0;
        for (let i = 0; i < layout.slots; i++) {
          if (!state.photos.some((p) => p.slotIndex === i)) {
            slot = i;
            break;
          }
        }
      }
      const existingIdx = state.photos.findIndex((p) => p.slotIndex === slot);
      const entry = {
        photoId: photoObj.id || null,
        imagePath: photoObj.imagePath,
        slotIndex: slot,
        x: 50,
        y: 50,
        scale: 1,
        rotation: 0,
        cropX: 50,
        cropY: 50,
        cropZoom: 1,
        aspect: "original"
      };
      if (existingIdx >= 0) {
        state.photos[existingIdx] = entry;
        selectedSelection = { type: "photo", index: existingIdx };
      } else {
        state.photos.push(entry);
        selectedSelection = { type: "photo", index: state.photos.length - 1 };
      }
    }
    renderControls();
    renderPreview();
  }

  async function handlePhotoFiles(fileList) {
    const files = Array.from(fileList || []).slice(0, 6);
    if (!files.length) return;

    const statusEl = document.getElementById("uploadPhotoStatus");
    if (statusEl) statusEl.textContent = "Uploading photographs…";

    if (!userAccount) {
      // Allow local guest preview using object URLs.
      for (const file of files) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) continue;
        const localUrl = URL.createObjectURL(file);
        const item = { id: null, imagePath: localUrl, originalName: file.name, isLocalPreview: true };
        uploadedTray.unshift(item);
        assignPhotoToSlot(item);
      }
      if (statusEl) statusEl.textContent = "Previewing locally. Sign in to save uploads to your account.";
      return;
    }

    const formData = new FormData();
    files.forEach((f) => formData.append("photos", f));

    try {
      const res = await apiFetch("/api/custom-designs/photos", {
        method: "POST",
        body: formData
      });
      const added = res.photos || [];
      uploadedTray = [...added, ...uploadedTray];
      added.forEach((photo) => assignPhotoToSlot(photo));
      if (statusEl) statusEl.textContent = res.message || "Photos uploaded!";
    } catch (error) {
      if (statusEl) statusEl.textContent = error.message || "Could not upload photos.";
    }
  }

  function loadImageElement(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function drawCoverImage(ctx, img, dx, dy, dw, dh, cropX = 50, cropY = 50, zoom = 1) {
    if (!img || !img.width || !img.height) return;
    const scale = Math.max(dw / img.width, dh / img.height) * (zoom || 1);
    const sw = dw / scale;
    const sh = dh / scale;
    const maxOffsetX = Math.max(0, img.width - sw);
    const maxOffsetY = Math.max(0, img.height - sh);
    const sx = maxOffsetX * (cropX / 100);
    const sy = maxOffsetY * (cropY / 100);
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  async function renderDesignToPngBlob() {
    const canvas = document.createElement("canvas");
    const width = 800;
    const aspectParts = getSizeAspectRatio().split("/").map((n) => Number(n.trim()));
    const ratio = aspectParts.length === 2 ? aspectParts[0] / aspectParts[1] : 1.5;
    const height = Math.round(width / ratio);
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    const { style, border, layout } = computePricing();
    const framePad = style.frameWidth ? Math.round(style.frameWidth * 1.6) : 0;
    const matPad = state.frameShape === "polaroid" ? 28 : border.matWidth ? Math.round(border.matWidth * 1.5) : 0;
    const matBottomPad = state.frameShape === "polaroid" ? 86 : matPad;

    // Frame fill
    ctx.fillStyle = style.frameColor === "transparent" ? "#FAF6EC" : style.frameColor;
    ctx.fillRect(0, 0, width, height);

    // Mat fill
    const mx = framePad;
    const my = framePad;
    const mw = width - framePad * 2;
    const mh = height - framePad * 2;
    ctx.fillStyle = state.frameShape === "polaroid" ? "#FFFEFC" : (matPad > 0 ? "#FAF6EC" : "#F7F5EF");
    ctx.fillRect(mx, my, mw, mh);

    if (border.id === "double-gold") {
      ctx.strokeStyle = "#c9a664";
      ctx.lineWidth = 3;
      ctx.strokeRect(mx + 6, my + 6, mw - 12, mh - 12);
    }

    // Surface box
    const sx = mx + matPad;
    const sy = my + matPad;
    const sw = mw - matPad * 2;
    const sh = mh - matPad - matBottomPad;

    ctx.save();
    ctx.beginPath();
    if (state.frameShape === "circle") {
      ctx.arc(sx + sw / 2, sy + sh / 2, Math.min(sw, sh) / 2, 0, Math.PI * 2);
    } else {
      ctx.rect(sx, sy, sw, sh);
    }
    ctx.clip();

    // Background color approximation for snapshot
    const bgCss = resolveBackgroundCss();
    const hexMatch = /#[0-9a-f]{6}/i.exec(bgCss);
    ctx.fillStyle = hexMatch ? hexMatch[0] : "#F7F5EF";
    ctx.fillRect(sx, sy, sw, sh);

    // Draw photos
    if (state.layoutId === "collage-free") {
      for (const p of state.photos) {
        if (!p.imagePath || p.imagePath.startsWith("blob:")) continue;
        const img = await loadImageElement(p.imagePath);
        if (!img) continue;
        const pw = sw * 0.38 * (p.scale || 1);
        const ph = pw * 0.75;
        const cx = sx + sw * (p.x / 100);
        const cy = sy + sh * (p.y / 100);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(((p.rotation || 0) * Math.PI) / 180);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(-pw / 2 - 6, -ph / 2 - 6, pw + 12, ph + 12);
        ctx.beginPath();
        ctx.rect(-pw / 2, -ph / 2, pw, ph);
        ctx.clip();
        drawCoverImage(ctx, img, -pw / 2, -ph / 2, pw, ph, p.cropX ?? 50, p.cropY ?? 50, p.cropZoom || 1);
        ctx.restore();
      }
    } else {
      const pad = Math.round(sw * 0.09);
      const gap = 16;
      const gx = sx + pad;
      const gy = sy + pad;
      const gw = sw - pad * 2;
      const gh = sh - pad * 2;
      const rects = [];

      if (layout.slots === 1) {
        rects.push([gx, gy, gw, gh]);
      } else if (layout.slots === 2) {
        const cw = (gw - gap) / 2;
        rects.push([gx, gy, cw, gh], [gx + cw + gap, gy, cw, gh]);
      } else if (layout.slots === 3) {
        const cw = (gw - gap) / 2;
        const ch = (gh - gap) / 2;
        rects.push([gx, gy, gw, ch], [gx, gy + ch + gap, cw, ch], [gx + cw + gap, gy + ch + gap, cw, ch]);
      } else {
        const cw = (gw - gap) / 2;
        const ch = (gh - gap) / 2;
        rects.push([gx, gy, cw, ch], [gx + cw + gap, gy, cw, ch], [gx, gy + ch + gap, cw, ch], [gx + cw + gap, gy + ch + gap, cw, ch]);
      }

      for (let i = 0; i < rects.length; i++) {
        const [rx, ry, rw, rh] = rects[i];
        const photo = state.photos.find((p) => p.slotIndex === i);
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillRect(rx, ry, rw, rh);
        if (photo && photo.imagePath && !photo.imagePath.startsWith("blob:")) {
          const img = await loadImageElement(photo.imagePath);
          if (img) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(rx, ry, rw, rh);
            ctx.clip();
            ctx.translate(rx + rw / 2, ry + rh / 2);
            ctx.rotate(((photo.rotation || 0) * Math.PI) / 180);
            ctx.scale(photo.scale || 1, photo.scale || 1);
            drawCoverImage(ctx, img, -rw / 2, -rh / 2, rw, rh, photo.cropX ?? 50, photo.cropY ?? 50, photo.cropZoom || 1);
            ctx.restore();
          }
        }
      }
    }

    // Draw texts
    for (const t of state.texts) {
      ctx.save();
      ctx.font = `600 ${Math.round(t.size * 1.6)}px "${t.font}", serif`;
      ctx.fillStyle = t.color || "#18382D";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.text, sx + sw * (t.x / 100), sy + sh * (t.y / 100), sw * 0.88);
      ctx.restore();
    }

    // Draw stickers
    for (const s of state.stickers) {
      ctx.save();
      ctx.translate(sx + sw * (s.x / 100), sy + sh * (s.y / 100));
      ctx.rotate(((s.rotation || 0) * Math.PI) / 180);
      ctx.font = `${Math.round(s.size * 1.6)}px sans-serif`;
      ctx.fillStyle = s.color || "#E8873A";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(s.symbol, 0, 0);
      ctx.restore();
    }

    ctx.restore();

    return new Promise((resolve) => {
      try {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      } catch {
        resolve(null);
      }
    });
  }

  async function saveCurrentDesign({ addToBag = false } = {}) {
    const statusEl = document.getElementById("creatorSaveStatus");
    const saveBtn = document.getElementById("saveDesignBtn");
    const cartBtn = document.getElementById("addDesignToCartBtn");
    const cartLinkBox = document.getElementById("creatorCartSuccessLink");

    if (!userAccount) {
      location.href = "auth.html?mode=signup&next=create-memory.html";
      return;
    }

    const hasBlobPhoto = state.photos.some((p) => String(p.imagePath || "").startsWith("blob:"));
    if (hasBlobPhoto) {
      statusEl.textContent = "Please re-upload local preview photos after signing in so they can be saved.";
      statusEl.classList.add("is-error");
      return;
    }

    statusEl.classList.remove("is-error");
    statusEl.textContent = addToBag ? "Saving design and adding to bag…" : "Saving design…";
    if (saveBtn) saveBtn.disabled = true;
    if (cartBtn) cartBtn.disabled = true;

    try {
      const payload = {
        title: (document.getElementById("designTitleInput")?.value || state.title || "My Custom Memory").trim(),
        frameStyle: state.frameStyle,
        frameShape: state.frameShape,
        frameSize: state.frameSize,
        borderStyle: state.borderStyle,
        backgroundType: state.backgroundType,
        backgroundValue: state.backgroundValue,
        backgroundLabel: state.backgroundLabel,
        layoutId: state.layoutId,
        photos: state.photos,
        texts: state.texts,
        stickers: state.stickers
      };

      const formData = new FormData();
      formData.append("payload", JSON.stringify(payload));
      const previewBlob = await renderDesignToPngBlob();
      if (previewBlob) {
        formData.append("previewImage", previewBlob, "custom-memory.png");
      }

      const isUpdate = Boolean(state.designId);
      const endpoint = isUpdate ? `/api/custom-designs/${state.designId}` : "/api/custom-designs";
      const method = isUpdate ? "PUT" : "POST";
      const savedRes = await apiFetch(endpoint, { method, body: formData });
      state.designId = savedRes.design.id;
      state.title = savedRes.design.title;

      if (addToBag) {
        const cartRes = await apiFetch("/api/cart", {
          method: "POST",
          body: JSON.stringify({ customDesignId: savedRes.design.id, quantity: 1 })
        });
        if (typeof updateCartCount === "function") {
          cartState.itemCount = cartRes.itemCount || 0;
          updateCartCount();
        }
        statusEl.textContent = `"${savedRes.design.title}" saved and added to your bag!`;
        if (cartLinkBox) cartLinkBox.hidden = false;
      } else {
        statusEl.textContent = `"${savedRes.design.title}" saved to your account!`;
      }

      await loadSavedDesigns();
    } catch (error) {
      statusEl.textContent = error.message || "Could not save custom design.";
      statusEl.classList.add("is-error");
    } finally {
      if (saveBtn) saveBtn.disabled = false;
      if (cartBtn) cartBtn.disabled = false;
    }
  }

  async function loadSavedDesigns() {
    const section = document.getElementById("savedDesignsSection");
    const grid = document.getElementById("savedDesignsGrid");
    if (!section || !grid || !userAccount) return;

    try {
      const res = await apiFetch("/api/custom-designs");
      const designs = res.designs || [];
      if (!designs.length) {
        section.hidden = true;
        return;
      }

      section.hidden = false;
      grid.innerHTML = designs.map((d) => `
        <article class="memory-card">
          <div class="memory-photo-wrap">
            <img src="${escapeHtml(d.previewImagePath || d.config?.photos?.[0]?.imagePath || "assets/images/hero-keepsakes.jpg")}" alt="${escapeHtml(d.title)}">
            <span class="memory-category-tag">${escapeHtml(d.priceLabel)}</span>
          </div>
          <div class="memory-card-body">
            <div class="memory-card-top">
              <span class="memory-customer">${escapeHtml(d.frameSize)} · ${escapeHtml(d.frameShape)}</span>
              <span class="status-pill status-approved">${escapeHtml(d.status)}</span>
            </div>
            <h3>${escapeHtml(d.title)}</h3>
            <p class="memory-desc">${escapeHtml((d.summary || []).join(" · "))}</p>
            <div class="memory-card-footer" style="flex-wrap:wrap;gap:8px;">
              <button type="button" class="admin-btn" data-load-design="${d.id}">Edit</button>
              <button type="button" class="admin-btn admin-btn-approve" data-bag-design="${d.id}">Add to Bag +</button>
              ${d.status !== "ordered" ? `<button type="button" class="admin-btn admin-btn-delete" data-delete-design="${d.id}">Delete</button>` : ""}
            </div>
          </div>
        </article>
      `).join("");
    } catch {
      section.hidden = true;
    }
  }

  function applyDesignObject(d) {
    pushHistory();
    state = {
      designId: d.id,
      title: d.title || "My Custom Memory",
      frameStyle: d.frameStyle,
      frameShape: d.frameShape,
      frameSize: d.frameSize,
      borderStyle: d.borderStyle,
      backgroundType: d.backgroundType,
      backgroundValue: d.backgroundValue,
      backgroundLabel: d.config?.backgroundLabel || "",
      layoutId: d.layoutId,
      photos: d.config?.photos || [],
      texts: d.config?.texts || [],
      stickers: d.config?.stickers || []
    };
    const titleInput = document.getElementById("designTitleInput");
    if (titleInput) titleInput.value = state.title;
    selectedSelection = { type: null, index: -1 };
    renderControls();
    renderPreview();
  }

  function bindCanvasInteractions() {
    const surface = document.getElementById("designCanvasSurface");
    if (!surface) return;

    let dragging = null;

    surface.addEventListener("pointerdown", (e) => {
      const dragEl = e.target.closest("[data-drag-kind]");
      if (dragEl) {
        const kind = dragEl.dataset.dragKind;
        const idx = Number(dragEl.dataset.idx);
        selectedSelection = { type: kind, index: idx };
        renderInspectors();
        renderPreview();

        const rect = surface.getBoundingClientRect();
        dragging = {
          kind,
          idx,
          rect,
          moved: false,
          startX: e.clientX,
          startY: e.clientY
        };
        if (kind === "text") switchStep("text");
        if (kind === "sticker") switchStep("text");
        if (kind === "photo") switchStep("photos");
        return;
      }

      const slotEl = e.target.closest("[data-slot-idx]");
      if (slotEl) {
        const photoIdx = slotEl.dataset.photoIdx !== undefined ? Number(slotEl.dataset.photoIdx) : -1;
        if (photoIdx >= 0) {
          selectedSelection = { type: "photo", index: photoIdx };
        } else {
          selectedSelection = { type: "slot", index: Number(slotEl.dataset.slotIdx) };
        }
        switchStep("photos");
        renderInspectors();
        renderPreview();
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = Math.abs(e.clientX - dragging.startX);
      const dy = Math.abs(e.clientY - dragging.startY);
      if (!dragging.moved && dx < 3 && dy < 3) return;
      if (!dragging.moved) {
        pushHistory();
        dragging.moved = true;
      }

      const xPct = Math.min(96, Math.max(4, ((e.clientX - dragging.rect.left) / dragging.rect.width) * 100));
      const yPct = Math.min(96, Math.max(4, ((e.clientY - dragging.rect.top) / dragging.rect.height) * 100));

      if (dragging.kind === "text" && state.texts[dragging.idx]) {
        state.texts[dragging.idx].x = Math.round(xPct);
        state.texts[dragging.idx].y = Math.round(yPct);
      } else if (dragging.kind === "sticker" && state.stickers[dragging.idx]) {
        state.stickers[dragging.idx].x = Math.round(xPct);
        state.stickers[dragging.idx].y = Math.round(yPct);
      } else if (dragging.kind === "photo" && state.photos[dragging.idx]) {
        state.photos[dragging.idx].x = Math.round(xPct);
        state.photos[dragging.idx].y = Math.round(yPct);
      }
      renderPreview();
    });

    window.addEventListener("pointerup", () => {
      dragging = null;
    });
  }

  function bindUiEvents() {
    document.getElementById("creatorStepsNav")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-step]");
      if (btn) switchStep(btn.dataset.step);
    });

    document.querySelectorAll("[data-goto-step]").forEach((btn) => {
      btn.addEventListener("click", () => switchStep(btn.dataset.gotoStep));
    });

    document.getElementById("undoBtn")?.addEventListener("click", () => {
      if (!historyPast.length) return;
      historyFuture.push(cloneState(state));
      state = historyPast.pop();
      selectedSelection = { type: null, index: -1 };
      updateHistoryButtons();
      renderControls();
      renderPreview();
    });

    document.getElementById("redoBtn")?.addEventListener("click", () => {
      if (!historyFuture.length) return;
      historyPast.push(cloneState(state));
      state = historyFuture.pop();
      selectedSelection = { type: null, index: -1 };
      updateHistoryButtons();
      renderControls();
      renderPreview();
    });

    document.getElementById("resetBtn")?.addEventListener("click", () => {
      pushHistory();
      state = createInitialState();
      selectedSelection = { type: null, index: -1 };
      document.getElementById("designTitleInput").value = state.title;
      renderControls();
      renderPreview();
    });

    const colorPicker = document.getElementById("customBgColor");
    colorPicker?.addEventListener("input", () => {
      state.backgroundType = "solid";
      state.backgroundValue = colorPicker.value;
      state.backgroundLabel = `Custom (${colorPicker.value})`;
      document.getElementById("customBgColorHex").textContent = colorPicker.value;
      renderPreview();
    });

    // Photo upload + dropzone
    const photoInput = document.getElementById("creatorPhotoInput");
    const dropzone = document.getElementById("uploadDropzone");
    photoInput?.addEventListener("change", () => {
      handlePhotoFiles(photoInput.files);
      photoInput.value = "";
    });
    if (dropzone) {
      dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
        handlePhotoFiles(e.dataTransfer?.files);
      });
    }

    document.getElementById("uploadedPhotosTray")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tray-idx]");
      if (!btn) return;
      const photoObj = uploadedTray[Number(btn.dataset.trayIdx)];
      if (!photoObj) return;
      const targetSlot = selectedSelection.type === "slot"
        ? selectedSelection.index
        : selectedSelection.type === "photo" && state.photos[selectedSelection.index]
          ? state.photos[selectedSelection.index].slotIndex
          : null;
      assignPhotoToSlot(photoObj, targetSlot);
    });

    // Photo inspector controls
    const updateSelectedPhoto = (mutateFn, record = false) => {
      if (selectedSelection.type !== "photo" || !state.photos[selectedSelection.index]) return;
      if (record) pushHistory();
      mutateFn(state.photos[selectedSelection.index]);
      renderInspectors();
      renderPreview();
    };

    document.getElementById("photoCropAspect")?.addEventListener("change", (e) => updateSelectedPhoto((p) => { p.aspect = e.target.value; }, true));
    document.getElementById("photoZoom")?.addEventListener("input", (e) => updateSelectedPhoto((p) => { p.cropZoom = Number(e.target.value); }));
    document.getElementById("photoCropX")?.addEventListener("input", (e) => updateSelectedPhoto((p) => { p.cropX = Number(e.target.value); }));
    document.getElementById("photoCropY")?.addEventListener("input", (e) => updateSelectedPhoto((p) => { p.cropY = Number(e.target.value); }));
    document.getElementById("photoRotation")?.addEventListener("input", (e) => updateSelectedPhoto((p) => { p.rotation = Number(e.target.value); }));
    document.getElementById("photoScale")?.addEventListener("input", (e) => updateSelectedPhoto((p) => { p.scale = Number(e.target.value); }));
    document.getElementById("rotateLeftBtn")?.addEventListener("click", () => updateSelectedPhoto((p) => { p.rotation = (p.rotation || 0) - 90; }, true));
    document.getElementById("rotateRightBtn")?.addEventListener("click", () => updateSelectedPhoto((p) => { p.rotation = (p.rotation || 0) + 90; }, true));
    document.getElementById("centerPhotoBtn")?.addEventListener("click", () => updateSelectedPhoto((p) => { p.cropX = 50; p.cropY = 50; p.cropZoom = 1; p.x = 50; p.y = 50; }, true));

    document.getElementById("removeSelectedPhotoBtn")?.addEventListener("click", () => {
      if (selectedSelection.type !== "photo") return;
      pushHistory();
      state.photos.splice(selectedSelection.index, 1);
      selectedSelection = { type: null, index: -1 };
      renderControls();
      renderPreview();
    });

    // Text controls
    document.querySelectorAll("[data-quote-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("newTextValue").value = btn.dataset.quotePreset;
      });
    });

    document.getElementById("addTextBtn")?.addEventListener("click", () => {
      const input = document.getElementById("newTextValue");
      const val = String(input?.value || "").trim();
      if (!val) return;
      pushHistory();
      state.texts.push({
        id: "txt-" + Date.now(),
        text: val,
        font: "Playfair Display",
        size: 24,
        color: "#18382D",
        x: 50,
        y: 82 - (state.texts.length % 4) * 10
      });
      input.value = "";
      selectedSelection = { type: "text", index: state.texts.length - 1 };
      renderInspectors();
      renderPreview();
    });

    const updateSelectedText = (mutateFn) => {
      if (selectedSelection.type !== "text" || !state.texts[selectedSelection.index]) return;
      mutateFn(state.texts[selectedSelection.index]);
      renderInspectors();
      renderPreview();
    };
    document.getElementById("editTextContent")?.addEventListener("input", (e) => updateSelectedText((t) => { t.text = e.target.value; }));
    document.getElementById("editTextFont")?.addEventListener("change", (e) => updateSelectedText((t) => { t.font = e.target.value; }));
    document.getElementById("editTextSize")?.addEventListener("input", (e) => updateSelectedText((t) => { t.size = Number(e.target.value); }));
    document.getElementById("editTextColor")?.addEventListener("input", (e) => updateSelectedText((t) => { t.color = e.target.value; }));
    document.getElementById("removeSelectedTextBtn")?.addEventListener("click", () => {
      if (selectedSelection.type !== "text") return;
      pushHistory();
      state.texts.splice(selectedSelection.index, 1);
      selectedSelection = { type: null, index: -1 };
      renderInspectors();
      renderPreview();
    });

    // Stickers palette
    const palette = document.getElementById("stickerPalette");
    if (palette) {
      palette.innerHTML = STICKERS.map((s, idx) => `
        <button type="button" class="sticker-chip" data-sticker-idx="${idx}">
          <span style="color:${escapeHtml(s.color)};font-size:16px;">${escapeHtml(s.symbol)}</span>
          <span>${escapeHtml(s.label)}</span>
        </button>
      `).join("");
      palette.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-sticker-idx]");
        if (!btn) return;
        const tpl = STICKERS[Number(btn.dataset.stickerIdx)];
        if (!tpl) return;
        pushHistory();
        state.stickers.push({
          id: "stk-" + Date.now(),
          symbol: tpl.symbol,
          label: tpl.label,
          color: tpl.color,
          size: 36,
          rotation: 0,
          x: 20 + ((state.stickers.length * 14) % 60),
          y: 18 + ((state.stickers.length * 10) % 40)
        });
        selectedSelection = { type: "sticker", index: state.stickers.length - 1 };
        renderInspectors();
        renderPreview();
      });
    }

    const updateSelectedSticker = (mutateFn) => {
      if (selectedSelection.type !== "sticker" || !state.stickers[selectedSelection.index]) return;
      mutateFn(state.stickers[selectedSelection.index]);
      renderInspectors();
      renderPreview();
    };
    document.getElementById("editStickerSize")?.addEventListener("input", (e) => updateSelectedSticker((s) => { s.size = Number(e.target.value); }));
    document.getElementById("editStickerRotation")?.addEventListener("input", (e) => updateSelectedSticker((s) => { s.rotation = Number(e.target.value); }));
    document.getElementById("editStickerColor")?.addEventListener("input", (e) => updateSelectedSticker((s) => { s.color = e.target.value; }));
    document.getElementById("removeSelectedStickerBtn")?.addEventListener("click", () => {
      if (selectedSelection.type !== "sticker") return;
      pushHistory();
      state.stickers.splice(selectedSelection.index, 1);
      selectedSelection = { type: null, index: -1 };
      renderInspectors();
      renderPreview();
    });

    document.getElementById("designTitleInput")?.addEventListener("input", (e) => {
      state.title = e.target.value;
    });

    document.getElementById("saveDesignBtn")?.addEventListener("click", () => saveCurrentDesign({ addToBag: false }));
    document.getElementById("addDesignToCartBtn")?.addEventListener("click", () => saveCurrentDesign({ addToBag: true }));

    document.getElementById("savedDesignsGrid")?.addEventListener("click", async (e) => {
      const loadBtn = e.target.closest("[data-load-design]");
      if (loadBtn) {
        try {
          const res = await apiFetch(`/api/custom-designs/${loadBtn.dataset.loadDesign}`);
          applyDesignObject(res.design);
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err) {
          alert(err.message || "Could not load design.");
        }
        return;
      }

      const bagBtn = e.target.closest("[data-bag-design]");
      if (bagBtn) {
        try {
          const cartRes = await apiFetch("/api/cart", {
            method: "POST",
            body: JSON.stringify({ customDesignId: Number(bagBtn.dataset.bagDesign), quantity: 1 })
          });
          if (typeof updateCartCount === "function") {
            cartState.itemCount = cartRes.itemCount || 0;
            updateCartCount();
          }
          bagBtn.textContent = "Added ✓";
        } catch (err) {
          alert(err.message || "Could not add design to bag.");
        }
        return;
      }

      const delBtn = e.target.closest("[data-delete-design]");
      if (delBtn) {
        if (!confirm("Delete this saved design?")) return;
        try {
          await apiFetch(`/api/custom-designs/${delBtn.dataset.deleteDesign}`, { method: "DELETE" });
          if (state.designId === Number(delBtn.dataset.deleteDesign)) {
            state.designId = null;
          }
          await loadSavedDesigns();
        } catch (err) {
          alert(err.message || "Could not delete design.");
        }
      }
    });
  }

  async function initCreatorStudio() {
    if (!document.getElementById("designCanvasSurface")) return;

    try {
      const opts = await apiFetch("/api/custom-designs/options");
      if (opts?.options) catalogOptions = opts.options;
    } catch {
      // Keep default options if offline.
    }

    try {
      const me = await apiFetch("/api/auth/me");
      userAccount = me?.authenticated ? me.user : null;
    } catch {
      userAccount = null;
    }

    const banner = document.getElementById("creatorAuthBanner");
    if (banner) banner.hidden = Boolean(userAccount);

    if (userAccount) {
      try {
        const photosRes = await apiFetch("/api/custom-designs/photos");
        uploadedTray = photosRes.photos || [];
      } catch {
        uploadedTray = [];
      }

      const designIdParam = Number(new URLSearchParams(location.search).get("designId"));
      if (designIdParam > 0) {
        try {
          const dRes = await apiFetch(`/api/custom-designs/${designIdParam}`);
          if (dRes?.design) applyDesignObject(dRes.design);
        } catch {
          // Ignore invalid designId param.
        }
      }

      await loadSavedDesigns();
    }

    bindCanvasInteractions();
    bindUiEvents();
    renderControls();
    renderPreview();
  }

  document.addEventListener("DOMContentLoaded", initCreatorStudio);
})();
