async function initAdminDashboard() {
  const root = document.getElementById("adminRoot");
  if (!root) return;

  let me = null;
  try {
    me = await apiFetch("/api/auth/me");
  } catch {
    me = null;
  }

  if (!me?.authenticated || !me.user) {
    root.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">ADMINISTRATION</p>
        <h1>Sign in as administrator</h1>
        <p>Please log in with an administrator account to manage customer memories and reviews.</p>
        <a class="button button-dark" href="auth.html?mode=login&next=admin.html">Log in to continue →</a>
      </div>
    `;
    return;
  }

  if (me.user.role !== "admin") {
    root.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">ACCESS RESTRICTED</p>
        <h1>Administrator access required</h1>
        <p>Your account (${escapeHtml(me.user.email)}) is a customer account and cannot access moderation controls.</p>
        <a class="button button-dark" href="index.html">Back to storefront →</a>
      </div>
    `;
    return;
  }

  let activeTab = "memories";
  let statusFilter = "all";

  root.innerHTML = `
    <div class="section-heading">
      <div>
        <p class="eyebrow">MINDFULL MODERATION</p>
        <h1>Customer Memories &amp; Reviews</h1>
      </div>
      <a class="text-link dark-link" href="index.html">View live storefront ↗</a>
    </div>

    <div class="admin-stats" id="adminStats"></div>

    <div class="admin-toolbar">
      <div class="combo-filter" id="adminTypeTabs">
        <button type="button" class="filter-button active" data-admin-tab="memories">Customer Memories</button>
        <button type="button" class="filter-button" data-admin-tab="reviews">Customer Reviews</button>
      </div>
      <div class="combo-filter" id="adminStatusFilters">
        <button type="button" class="filter-button active" data-admin-status="all">All</button>
        <button type="button" class="filter-button" data-admin-status="pending">Pending</button>
        <button type="button" class="filter-button" data-admin-status="approved">Approved</button>
        <button type="button" class="filter-button" data-admin-status="rejected">Rejected</button>
      </div>
    </div>

    <div class="admin-list" id="adminItemsList" aria-live="polite">
      <p class="catalog-note">Loading submissions…</p>
    </div>
  `;

  async function loadOverview() {
    const statsEl = document.getElementById("adminStats");
    try {
      const data = await apiFetch("/api/admin/overview");
      const o = data.overview;
      statsEl.innerHTML = `
        <div class="admin-stat-card"><span>Pending Memories</span><strong>${o.memories.pending}</strong></div>
        <div class="admin-stat-card"><span>Approved Memories</span><strong>${o.memories.approved}</strong></div>
        <div class="admin-stat-card"><span>Pending Reviews</span><strong>${o.reviews.pending}</strong></div>
        <div class="admin-stat-card"><span>Approved Reviews</span><strong>${o.reviews.approved}</strong></div>
      `;
    } catch {
      statsEl.innerHTML = "";
    }
  }

  async function loadItems() {
    const listEl = document.getElementById("adminItemsList");
    listEl.innerHTML = '<p class="catalog-note">Loading…</p>';
    try {
      const endpoint = activeTab === "memories"
        ? `/api/admin/memories?status=${encodeURIComponent(statusFilter)}`
        : `/api/admin/reviews?status=${encodeURIComponent(statusFilter)}`;
      const data = await apiFetch(endpoint);
      const items = activeTab === "memories" ? (data.memories || []) : (data.reviews || []);

      if (!items.length) {
        listEl.innerHTML = `<div class="empty-state" style="padding:40px 0;"><h2>No ${activeTab} found</h2><p>Try switching the status filter above.</p></div>`;
        return;
      }

      if (activeTab === "memories") {
        listEl.innerHTML = items.map(m => `
          <article class="admin-item-card">
            <a href="${escapeHtml(m.imagePath)}" target="_blank" rel="noopener noreferrer">
              <img class="admin-item-thumb" src="${escapeHtml(m.imagePath)}" alt="${escapeHtml(m.title)}">
            </a>
            <div>
              <div class="story-detail-meta" style="margin:0 0 8px;">
                <span class="status-pill status-${escapeHtml(m.status)}">${escapeHtml(m.status)}</span>
                <span class="review-product-tag">${escapeHtml(m.category)}</span>
                <span class="review-product-tag">${escapeHtml(m.productName)}</span>
                ${m.isDemo ? '<span class="demo-badge">Demo</span>' : ''}
              </div>
              <h2 style="font:400 22px var(--serif);color:var(--green-deep);margin-bottom:4px;">${escapeHtml(m.title)}</h2>
              <p class="catalog-note" style="margin:0 0 8px;">By <strong>${escapeHtml(m.customerName)}</strong> · Submitted ${escapeHtml(formatDisplayDate(m.createdAt))}</p>
              <p>${escapeHtml(m.description)}</p>
            </div>
            <div class="admin-item-actions">
              ${m.status !== "approved" ? `<button class="admin-btn admin-btn-approve" type="button" data-action="approve" data-kind="memories" data-id="${m.id}">Approve</button>` : ""}
              ${m.status !== "rejected" ? `<button class="admin-btn admin-btn-reject" type="button" data-action="reject" data-kind="memories" data-id="${m.id}">Reject</button>` : ""}
              <button class="admin-btn admin-btn-delete" type="button" data-action="delete" data-kind="memories" data-id="${m.id}">Delete</button>
            </div>
          </article>
        `).join("");
      } else {
        listEl.innerHTML = items.map(r => `
          <article class="admin-item-card">
            ${r.photoPath
              ? `<a href="${escapeHtml(r.photoPath)}" target="_blank" rel="noopener noreferrer"><img class="admin-item-thumb" src="${escapeHtml(r.photoPath)}" alt="Customer review photo"></a>`
              : `<div class="admin-item-thumb" style="display:grid;place-items:center;color:var(--muted);font-size:12px;">No photo uploaded</div>`}
            <div>
              <div class="story-detail-meta" style="margin:0 0 8px;">
                <span class="status-pill status-${escapeHtml(r.status)}">${escapeHtml(r.status)}</span>
                <span class="review-stars" style="font-size:14px;">${renderStarsString(r.rating)}</span>
                <span class="review-product-tag">${escapeHtml(r.productName)}</span>
                ${r.isDemo ? '<span class="demo-badge">Demo</span>' : ''}
              </div>
              <h2 style="font:400 20px var(--serif);color:var(--green-deep);margin-bottom:4px;">${escapeHtml(r.customerName)}</h2>
              <p class="catalog-note" style="margin:0 0 8px;">Submitted ${escapeHtml(formatDisplayDate(r.createdAt))}</p>
              <p>${escapeHtml(r.reviewText)}</p>
            </div>
            <div class="admin-item-actions">
              ${r.status !== "approved" ? `<button class="admin-btn admin-btn-approve" type="button" data-action="approve" data-kind="reviews" data-id="${r.id}">Approve</button>` : ""}
              ${r.status !== "rejected" ? `<button class="admin-btn admin-btn-reject" type="button" data-action="reject" data-kind="reviews" data-id="${r.id}">Reject</button>` : ""}
              <button class="admin-btn admin-btn-delete" type="button" data-action="delete" data-kind="reviews" data-id="${r.id}">Delete</button>
            </div>
          </article>
        `).join("");
      }
    } catch (error) {
      listEl.innerHTML = `<p class="form-status is-error">${escapeHtml(error.message || "Failed to load submissions.")}</p>`;
    }
  }

  document.getElementById("adminTypeTabs")?.addEventListener("click", event => {
    const btn = event.target.closest("[data-admin-tab]");
    if (!btn) return;
    activeTab = btn.dataset.adminTab;
    document.querySelectorAll("[data-admin-tab]").forEach(el => el.classList.toggle("active", el === btn));
    loadItems();
  });

  document.getElementById("adminStatusFilters")?.addEventListener("click", event => {
    const btn = event.target.closest("[data-admin-status]");
    if (!btn) return;
    statusFilter = btn.dataset.adminStatus;
    document.querySelectorAll("[data-admin-status]").forEach(el => el.classList.toggle("active", el === btn));
    loadItems();
  });

  document.getElementById("adminItemsList")?.addEventListener("click", async event => {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const { action, kind, id } = btn.dataset;

    if (action === "delete" && !confirm("Delete this submission permanently?")) {
      return;
    }

    btn.disabled = true;
    try {
      if (action === "delete") {
        await apiFetch(`/api/admin/${kind}/${id}`, { method: "DELETE" });
      } else {
        const status = action === "approve" ? "approved" : "rejected";
        await apiFetch(`/api/admin/${kind}/${id}`, {
          method: "PATCH",
          body: JSON.stringify({ status })
        });
      }
      await Promise.all([loadOverview(), loadItems()]);
    } catch (error) {
      alert(error.message || "Moderation action failed.");
      btn.disabled = false;
    }
  });

  await Promise.all([loadOverview(), loadItems()]);
}

document.addEventListener("DOMContentLoaded", () => {
  initAdminDashboard();
});
