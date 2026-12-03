const fs = require("node:fs");
const path = require("node:path");
const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { createApp } = require("../app");
const { createSqlitePool } = require("../config/sqlite");
const { seedProducts, seedDemoShowcase } = require("../database/seed");
const { hashPassword } = require("../utils/password");
const catalogProducts = require("../database/catalogData");

// Minimal valid 1x1 PNG binary header + IHDR/IDAT/IEND bytes for upload validation tests.
const SAMPLE_PNG_BUFFER = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
  0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
  0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
  0x89, 0x00, 0x00, 0x00, 0x0a, 0x49, 0x44, 0x41,
  0x54, 0x78, 0x9c, 0x63, 0x00, 0x01, 0x00, 0x00,
  0x05, 0x00, 0x01, 0x0d, 0x0a, 0x2d, 0xb4, 0x00,
  0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae,
  0x42, 0x60, 0x82
]);

describe("MindFull Photography Backend API", () => {
  let pool;
  let server;
  let baseUrl;
  let customerCookie = "";
  let adminCookie = "";
  const createdUploadFiles = [];

  before(async () => {
    pool = createSqlitePool(":memory:");
    await seedProducts(pool);
    await seedDemoShowcase(pool);

    const adminHash = await hashPassword("adminpass123");
    await pool.query(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
      ["Studio Admin", "admin@mindfull.test", adminHash]
    );

    const app = createApp(pool);
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    for (const relPath of createdUploadFiles) {
      const abs = path.join(__dirname, "..", relPath);
      if (fs.existsSync(abs)) {
        fs.unlinkSync(abs);
      }
    }
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    if (pool) {
      await pool.end();
    }
  });

  it("returns health and DB status", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);

    const dbRes = await fetch(`${baseUrl}/api/health/db`);
    assert.equal(dbRes.status, 200);
    const dbData = await dbRes.json();
    assert.equal(dbData.databaseConnected, true);
    assert.equal(dbData.dialect, "sqlite");
  });

  it("blocks direct access to backend files", async () => {
    for (const filePath of ["/server.js", "/app.js", "/routes/auth.routes.js", "/middleware/auth.js", "/database/schema.sql"]) {
      const res = await fetch(`${baseUrl}${filePath}`);
      assert.equal(res.status, 404, `Expected 404 for ${filePath}`);
    }
  });

  it("lists and filters products with valid local image paths", async () => {
    const allRes = await fetch(`${baseUrl}/api/products`);
    assert.equal(allRes.status, 200);
    const allData = await allRes.json();
    assert.equal(allData.products.length, catalogProducts.length);
    for (const product of allData.products) {
      assert.ok(product.image.startsWith("assets/images/"), `Expected local image for ${product.id}, got ${product.image}`);
      const diskPath = path.join(__dirname, "..", product.image);
      assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${product.image}`);
    }

    const framesRes = await fetch(`${baseUrl}/api/products?category=frames`);
    const framesData = await framesRes.json();
    assert.equal(framesData.products.length, 2);

    const singleRes = await fetch(`${baseUrl}/api/products/frame-12x8`);
    assert.equal(singleRes.status, 200);
    const singleData = await singleRes.json();
    assert.equal(singleData.product.price, 399);
  });

  it("registers, logs in, reads current user, and enforces customer role", async () => {
    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Asha Rao",
        email: "asha@example.com",
        password: "password123"
      })
    });
    assert.equal(regRes.status, 201);
    const regData = await regRes.json();
    assert.equal(regData.user.role, "customer");
    customerCookie = regRes.headers.get("set-cookie").split(";")[0];

    const meRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Cookie: customerCookie }
    });
    const meData = await meRes.json();
    assert.equal(meData.authenticated, true);
    assert.equal(meData.user.email, "asha@example.com");

    const adminLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "admin@mindfull.test",
        password: "adminpass123"
      })
    });
    assert.equal(adminLogin.status, 200);
    adminCookie = adminLogin.headers.get("set-cookie").split(";")[0];
  });

  it("manages persistent cart, orders, and enquiries", async () => {
    const addRes = await fetch(`${baseUrl}/api/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({ productId: "frame-12x8", quantity: 2 })
    });
    assert.equal(addRes.status, 200);
    const cartData = await addRes.json();
    assert.equal(cartData.subtotal, 798);

    const orderRes = await fetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        customerName: "Asha Rao",
        customerPhone: "9876543210",
        notes: "Gift wrap please"
      })
    });
    assert.equal(orderRes.status, 201);
    const orderData = await orderRes.json();
    assert.ok(orderData.order.orderNumber.startsWith("MF-"));

    const enqRes = await fetch(`${baseUrl}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        productSlug: "family-mini",
        customerName: "Asha Rao",
        customerPhone: "9876543210",
        message: "Can you customise the frame caption?"
      })
    });
    assert.equal(enqRes.status, 201);
  });

  it("supports memory photo uploads, validation, category filtering, and admin moderation", async () => {
    // Public gallery initially serves seeded demo memories only.
    const publicRes = await fetch(`${baseUrl}/api/memories?category=Family`);
    assert.equal(publicRes.status, 200);
    const publicData = await publicRes.json();
    assert.ok(publicData.memories.length >= 1);
    assert.ok(publicData.memories.every((m) => m.category === "Family" && m.status === "approved"));

    // Unauthenticated upload is rejected.
    const unauthForm = new FormData();
    unauthForm.append("title", "Test");
    unauthForm.append("description", "Long enough test description");
    unauthForm.append("category", "Family");
    unauthForm.append("productSlug", "family-mini");
    unauthForm.append("photo", new Blob([SAMPLE_PNG_BUFFER], { type: "image/png" }), "test.png");
    const unauthRes = await fetch(`${baseUrl}/api/memories`, { method: "POST", body: unauthForm });
    assert.equal(unauthRes.status, 401);

    // Spoofed non-image buffer is rejected even with image/png MIME type.
    const spoofForm = new FormData();
    spoofForm.append("title", "Spoof File Test");
    spoofForm.append("description", "Trying to upload plain text disguised as PNG.");
    spoofForm.append("category", "Family");
    spoofForm.append("productSlug", "family-mini");
    spoofForm.append("photo", new Blob([Buffer.from("not actually an image")], { type: "image/png" }), "fake.png");
    const spoofRes = await fetch(`${baseUrl}/api/memories`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: spoofForm
    });
    assert.equal(spoofRes.status, 400);

    // Valid upload saves as pending.
    const validForm = new FormData();
    validForm.append("title", "Our Diwali Family Frame");
    validForm.append("description", "Unwrapping our personalised family photo frame together on Diwali night.");
    validForm.append("category", "Family");
    validForm.append("productSlug", "family-mini");
    validForm.append("photo", new Blob([SAMPLE_PNG_BUFFER], { type: "image/png" }), "diwali.png");

    const createRes = await fetch(`${baseUrl}/api/memories`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: validForm
    });
    assert.equal(createRes.status, 201);
    const createData = await createRes.json();
    assert.equal(createData.memory.status, "pending");
    createdUploadFiles.push(createData.memory.imagePath);

    // Uploaded image is served via /uploads.
    const imgRes = await fetch(`${baseUrl}/${createData.memory.imagePath}`);
    assert.equal(imgRes.status, 200);

    // Pending memory is NOT visible publicly yet.
    const beforeApprove = await (await fetch(`${baseUrl}/api/memories`)).json();
    assert.ok(!beforeApprove.memories.some((m) => m.id === createData.memory.id));

    // Customer sees their own pending submission under /mine.
    const mineData = await (await fetch(`${baseUrl}/api/memories/mine`, { headers: { Cookie: customerCookie } })).json();
    assert.equal(mineData.memories[0].status, "pending");

    // Customer CANNOT approve their own submission.
    const customerApproveRes = await fetch(`${baseUrl}/api/admin/memories/${createData.memory.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({ status: "approved" })
    });
    assert.equal(customerApproveRes.status, 403);

    // Admin approves the submission.
    const adminApproveRes = await fetch(`${baseUrl}/api/admin/memories/${createData.memory.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: adminCookie },
      body: JSON.stringify({ status: "approved" })
    });
    assert.equal(adminApproveRes.status, 200);

    // Now visible in public gallery.
    const afterApprove = await (await fetch(`${baseUrl}/api/memories`)).json();
    assert.ok(afterApprove.memories.some((m) => m.id === createData.memory.id));

    // Admin deletes the submission and cleans up the uploaded file.
    const delRes = await fetch(`${baseUrl}/api/admin/memories/${createData.memory.id}`, {
      method: "DELETE",
      headers: { Cookie: adminCookie }
    });
    assert.equal(delRes.status, 200);
    assert.equal(fs.existsSync(path.join(__dirname, "..", createData.memory.imagePath)), false);
  });

  it("supports customer reviews, duplicate prevention, average rating calculation, and admin approval", async () => {
    const initialRes = await (await fetch(`${baseUrl}/api/reviews`)).json();
    const initialCount = initialRes.totalReviews;
    assert.ok(initialCount >= 4);
    assert.ok(initialRes.averageRating > 0);

    // Invalid star rating rejected.
    const badForm = new FormData();
    badForm.append("productSlug", "frame-12x8");
    badForm.append("rating", "7");
    badForm.append("reviewText", "Trying an invalid star rating value.");
    const badRes = await fetch(`${baseUrl}/api/reviews`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: badForm
    });
    assert.equal(badRes.status, 400);

    // Valid review with optional photo upload.
    const revForm = new FormData();
    revForm.append("productSlug", "frame-12x8");
    revForm.append("rating", "5");
    revForm.append("reviewText", "Crisp print quality and sturdy wooden frame, arrived neatly packed.");
    revForm.append("photo", new Blob([SAMPLE_PNG_BUFFER], { type: "image/png" }), "review.png");

    const createRev = await fetch(`${baseUrl}/api/reviews`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: revForm
    });
    assert.equal(createRev.status, 201);
    const revData = await createRev.json();
    assert.equal(revData.review.status, "pending");
    createdUploadFiles.push(revData.review.photoPath);

    // Duplicate review for same product by same customer is rejected (409).
    const dupForm = new FormData();
    dupForm.append("productSlug", "frame-12x8");
    dupForm.append("rating", "4");
    dupForm.append("reviewText", "Second review for the same product should be blocked.");
    const dupRes = await fetch(`${baseUrl}/api/reviews`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: dupForm
    });
    assert.equal(dupRes.status, 409);

    // Approve via admin.
    const approveRes = await fetch(`${baseUrl}/api/admin/reviews/${revData.review.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: adminCookie },
      body: JSON.stringify({ status: "approved" })
    });
    assert.equal(approveRes.status, 200);

    const updatedList = await (await fetch(`${baseUrl}/api/reviews`)).json();
    assert.equal(updatedList.totalReviews, initialCount + 1);

    // Clean up review & uploaded file via admin delete.
    const delRev = await fetch(`${baseUrl}/api/admin/reviews/${revData.review.id}`, {
      method: "DELETE",
      headers: { Cookie: adminCookie }
    });
    assert.equal(delRev.status, 200);
  });

  it("supports Custom Memory Creator multi-photo upload, pricing, saving, cart integration, and checkout", async () => {
    // 1. Options & price calculation endpoint
    const optsRes = await fetch(`${baseUrl}/api/custom-designs/options`);
    assert.equal(optsRes.status, 200);
    const optsData = await optsRes.json();
    assert.ok(optsData.options.frameStyles.length >= 5);

    const priceRes = await fetch(`${baseUrl}/api/custom-designs/price`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        frameShape: "arch",
        frameSize: "12x8",
        frameStyle: "classic-oak",
        borderStyle: "slim-mat",
        backgroundType: "pattern",
        layoutId: "duo-split",
        stickers: [{ symbol: "♡" }]
      })
    });
    assert.equal(priceRes.status, 200);
    const priceData = await priceRes.json();
    // 649 (12x8) + 150 (classic-oak) + 150 (arch) + 80 (slim-mat) + 80 (duo-split) + 60 (pattern) + 40 (stickers) = 1209
    assert.equal(priceData.unitPrice, 1209);

    // 2. Multi-photo upload (2 valid PNGs)
    const uploadForm = new FormData();
    uploadForm.append("photos", new Blob([SAMPLE_PNG_BUFFER], { type: "image/png" }), "p1.png");
    uploadForm.append("photos", new Blob([SAMPLE_PNG_BUFFER], { type: "image/png" }), "p2.png");
    const uploadRes = await fetch(`${baseUrl}/api/custom-designs/photos`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: uploadForm
    });
    assert.equal(uploadRes.status, 201);
    const uploadData = await uploadRes.json();
    assert.equal(uploadData.photos.length, 2);
    uploadData.photos.forEach((p) => createdUploadFiles.push(p.imagePath));

    // Reject spoofed file in multi-upload
    const badUploadForm = new FormData();
    badUploadForm.append("photos", new Blob([Buffer.from("not-an-image")], { type: "image/png" }), "fake.png");
    const badUploadRes = await fetch(`${baseUrl}/api/custom-designs/photos`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: badUploadForm
    });
    assert.equal(badUploadRes.status, 400);

    // 3. Save custom design with rendered preview image
    const designPayload = {
      title: "Anniversary Keepsake Frame",
      frameShape: "arch",
      frameSize: "12x8",
      frameStyle: "classic-oak",
      borderStyle: "slim-mat",
      backgroundType: "pattern",
      backgroundValue: "pattern-linen",
      backgroundLabel: "Linen Weave",
      layoutId: "duo-split",
      photos: uploadData.photos.map((p, idx) => ({
        photoId: p.id,
        imagePath: p.imagePath,
        slotIndex: idx,
        x: 50,
        y: 50,
        scale: 1.1,
        rotation: 15,
        cropX: 40,
        cropY: 60,
        cropZoom: 1.3,
        aspect: "4:3"
      })),
      texts: [{ id: "t1", text: "Asha & Dev · 2026", font: "Playfair Display", size: 26, color: "#18382D", x: 50, y: 86 }],
      stickers: [{ id: "s1", symbol: "♡", label: "Heart", color: "#F27F72", size: 36, rotation: 0, x: 20, y: 20 }]
    };

    const saveForm = new FormData();
    saveForm.append("payload", JSON.stringify(designPayload));
    saveForm.append("previewImage", new Blob([SAMPLE_PNG_BUFFER], { type: "image/png" }), "preview1.png");

    const saveRes = await fetch(`${baseUrl}/api/custom-designs`, {
      method: "POST",
      headers: { Cookie: customerCookie },
      body: saveForm
    });
    assert.equal(saveRes.status, 201);
    const saveData = await saveRes.json();
    assert.equal(saveData.design.unitPrice, 1209);
    assert.equal(saveData.design.status, "draft");
    assert.ok(saveData.design.previewImagePath.startsWith("uploads/custom-previews/"));
    createdUploadFiles.push(saveData.design.previewImagePath);

    // 4. Update design and verify old preview cleanup
    const oldPreviewPath = saveData.design.previewImagePath;
    const updateForm = new FormData();
    updateForm.append("payload", JSON.stringify({ ...designPayload, title: "Updated Anniversary Frame" }));
    updateForm.append("previewImage", new Blob([SAMPLE_PNG_BUFFER], { type: "image/png" }), "preview2.png");

    const updateRes = await fetch(`${baseUrl}/api/custom-designs/${saveData.design.id}`, {
      method: "PUT",
      headers: { Cookie: customerCookie },
      body: updateForm
    });
    assert.equal(updateRes.status, 200);
    const updateData = await updateRes.json();
    assert.equal(updateData.design.title, "Updated Anniversary Frame");
    assert.notEqual(updateData.design.previewImagePath, oldPreviewPath);
    assert.equal(fs.existsSync(path.join(__dirname, "..", oldPreviewPath)), false);
    createdUploadFiles.push(updateData.design.previewImagePath);

    // 5. Add custom design + standard product to cart
    const addCustomCart = await fetch(`${baseUrl}/api/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({ customDesignId: saveData.design.id, quantity: 2 })
    });
    assert.equal(addCustomCart.status, 200);
    const cartWithCustom = await addCustomCart.json();
    assert.equal(cartWithCustom.itemCount, 2);
    assert.equal(cartWithCustom.subtotal, 2418);
    assert.equal(cartWithCustom.items[0].kind, "custom_design");

    // 6. Checkout and verify custom options & preview persist in order_items
    const orderRes = await fetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        customerName: "Asha Rao",
        customerPhone: "9876543210",
        notes: "Custom design test order"
      })
    });
    assert.equal(orderRes.status, 201);
    const orderData = await orderRes.json();
    assert.equal(orderData.order.totalAmount, 2418);
    assert.equal(orderData.order.items[0].customDesignId, saveData.design.id);
    assert.ok(orderData.order.items[0].customOptions.summary.length >= 5);

    const historyRes = await fetch(`${baseUrl}/api/orders`, { headers: { Cookie: customerCookie } });
    const historyData = await historyRes.json();
    const latestOrder = historyData.orders[0];
    assert.equal(latestOrder.items[0].customDesignId, saveData.design.id);
    assert.equal(latestOrder.items[0].previewImagePath, updateData.design.previewImagePath);

    // Ordered design cannot be deleted
    const delOrderedRes = await fetch(`${baseUrl}/api/custom-designs/${saveData.design.id}`, {
      method: "DELETE",
      headers: { Cookie: customerCookie }
    });
    assert.equal(delOrderedRes.status, 409);
  });
});
