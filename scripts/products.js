/* ============================================================
   ElectroBasics — Products
   Card rendering, image placeholders, search
   ============================================================ */

/* ── Category metadata ─────────────────────────────────────── */
const CATEGORY_META = {
  'microcontrollers': { label: 'Microcontrollers', icon: '🔧', color: '#007BFF', bg: '#e8f2ff' },
  'sensors':          { label: 'Sensors',          icon: '📡', color: '#7C3AED', bg: '#f3e8ff' },
  'modules':          { label: 'Modules',          icon: '⚡', color: '#0D9488', bg: '#e6f7f5' },
  'robotics':         { label: 'Robotics',         icon: '🤖', color: '#DC2626', bg: '#fef2f2' },
  'tools':            { label: 'Tools',            icon: '🔩', color: '#4B5563', bg: '#f3f4f6' },
  'starter-kits':     { label: 'Starter Kits',    icon: '🧰', color: '#FF7A00', bg: '#fff4e8' },
};

/* ── Image placeholder ─────────────────────────────────────── */
function getProductImageHTML(product, size = 220) {
  const meta = CATEGORY_META[product.category] || { icon: '📦', color: '#007BFF', bg: '#e8f2ff' };
  return `
    <div class="product-img-placeholder" style="background: linear-gradient(135deg, ${meta.bg} 0%, ${meta.color}15 100%); height: ${size > 100 ? '100%' : size+'px'};">
      <span class="placeholder-icon" style="color: ${meta.color}">${meta.icon}</span>
      <span style="font-size:.7rem; color: ${meta.color}; opacity:.7; max-width:90%; text-align:center;">${product.name}</span>
    </div>`;
}

/* ── Star rating ───────────────────────────────────────────── */
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    '★'.repeat(full) +
    (half ? '½' : '') +
    '☆'.repeat(empty)
  );
}

/* ── Discount percentage ───────────────────────────────────── */
function calcDiscount(price, original) {
  if (!original || original <= price) return 0;
  return Math.round((1 - price / original) * 100);
}

/* ── Badge HTML ────────────────────────────────────────────── */
function getBadgeHTML(badge) {
  if (!badge) return '';
  const colors = {
    'Best Seller': 'badge-orange',
    'Popular':     'badge-blue',
    'Top Rated':   'badge-green',
    'New':         'badge-purple',
    'Great Value': 'badge-green',
    'Upgraded':    'badge-blue',
    'Budget Pick': 'badge-gray',
    'Must Have':   'badge-orange',
    'Essential':   'badge-blue',
    'Kit':         'badge-purple',
  };
  const cls = colors[badge] || 'badge-gray';
  return `<span class="badge ${cls}">${badge}</span>`;
}

/* ── Product Card ──────────────────────────────────────────── */
function renderProductCard(product, basePath = '../') {
  const meta     = CATEGORY_META[product.category] || {};
  const discount = calcDiscount(product.price, product.originalPrice);
  const saveBadge = discount > 0
    ? `<span class="price-save">-${discount}%</span>`
    : '';
  const originalPrice = product.originalPrice
    ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>`
    : '';

  return `
<article class="product-card" data-id="${product.id}" data-category="${product.category}">
  <div class="product-card-img">
    ${getProductImageHTML(product)}
    <div class="product-card-badge">${getBadgeHTML(product.badge)}</div>
    <div class="product-card-actions">
      <button class="product-card-action-btn" onclick="addToCart('${product.id}')" title="Add to cart" aria-label="Add ${product.name} to cart">
        🛒
      </button>
      <a href="${basePath}pages/product.html?id=${product.id}" class="product-card-action-btn" title="View details" aria-label="View ${product.name} details">
        👁
      </a>
    </div>
  </div>
  <div class="product-card-body">
    <span class="product-category-tag" style="color:${meta.color || 'var(--blue)'}">
      ${meta.icon || ''} ${meta.label || product.category}
    </span>
    <h3 class="product-name">
      <a href="${basePath}pages/product.html?id=${product.id}">${product.name}</a>
    </h3>
    <div class="product-rating">
      <div class="stars" aria-label="${product.rating} out of 5 stars">${renderStars(product.rating)}</div>
      <span class="rating-count">(${product.reviews.toLocaleString()})</span>
    </div>
    <div class="product-price">
      <span class="price-current">$${product.price.toFixed(2)}</span>
      ${originalPrice}
      ${saveBadge}
    </div>
  </div>
  <div class="product-card-footer">
    <button class="btn btn-primary" onclick="addToCart('${product.id}')">Add to Cart</button>
    <a href="${basePath}pages/product.html?id=${product.id}" class="btn btn-outline btn-sm">Details</a>
  </div>
</article>`;
}

/* ── Tutorial Card ─────────────────────────────────────────── */
const TUTORIAL_IMG_COLORS = {
  'Microcontrollers': '#007BFF',
  'Sensors':          '#7C3AED',
  'Robotics':         '#DC2626',
  'IoT':              '#0D9488',
  'Displays':         '#F59E0B',
  'Modules':          '#10B981',
  'Skills':           '#6B7280',
};

const TUTORIAL_IMG_ICONS = {
  'Microcontrollers': '🔧',
  'Sensors':          '📡',
  'Robotics':         '🤖',
  'IoT':              '🌐',
  'Displays':         '🖥️',
  'Modules':          '⚡',
  'Skills':           '🛠️',
};

function getDifficultyBadge(difficulty) {
  const cls = {
    'Beginner':     'badge-beginner',
    'Intermediate': 'badge-intermediate',
    'Advanced':     'badge-advanced',
  }[difficulty] || 'badge-gray';
  return `<span class="badge ${cls}">${difficulty}</span>`;
}

function renderTutorialCard(tutorial, basePath = '../') {
  const color = TUTORIAL_IMG_COLORS[tutorial.category] || '#007BFF';
  const icon  = TUTORIAL_IMG_ICONS[tutorial.category]  || '📚';

  return `
<article class="tutorial-card">
  <div class="tutorial-card-img" style="background: linear-gradient(135deg, ${color}cc 0%, ${color} 100%);">
    <span style="position:relative;z-index:1;font-size:3rem;">${icon}</span>
  </div>
  <div class="tutorial-card-body">
    <div class="tutorial-meta">
      <span class="tutorial-category">${tutorial.category}</span>
      ${getDifficultyBadge(tutorial.difficulty)}
      <span class="tutorial-duration">⏱ ${tutorial.duration}</span>
    </div>
    <h3>${tutorial.title}</h3>
    <p>${tutorial.description}</p>
    <a href="${basePath}pages/learn.html#${tutorial.id}" class="btn btn-outline btn-sm">Read Tutorial →</a>
  </div>
</article>`;
}

/* ── Grid Renderer ─────────────────────────────────────────── */
function renderProductGrid(containerId, products, basePath = '../') {
  const el = document.getElementById(containerId);
  if (!el) return;

  if (!products || products.length === 0) {
    el.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding: 3rem; color: var(--gray-500);">
        <div style="font-size:3rem; margin-bottom:1rem;">🔍</div>
        <p style="font-weight:600;">No products found</p>
        <p style="font-size:.85rem; margin-top:.5rem;">Try adjusting your filters or search terms.</p>
      </div>`;
    return;
  }

  el.innerHTML = products.map(p => renderProductCard(p, basePath)).join('');
}

/* ── Search UI ─────────────────────────────────────────────── */
function initSearchDropdown(basePath = '../') {
  const input    = document.getElementById('header-search');
  const dropdown = document.getElementById('search-dropdown');
  if (!input || !dropdown) return;

  let debounceTimer;

  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim();
      if (q.length < 2) {
        dropdown.hidden = true;
        return;
      }
      const results = searchProducts(q).slice(0, 6);
      if (results.length === 0) {
        dropdown.hidden = false;
        dropdown.innerHTML = `<div class="search-no-results">No results for "<strong>${escapeHtml(q)}</strong>"</div>`;
        return;
      }
      dropdown.hidden = false;
      dropdown.innerHTML = results.map(p => {
        const meta = CATEGORY_META[p.category] || {};
        return `
          <a href="${basePath}pages/product.html?id=${p.id}" class="search-result-item">
            <div class="search-result-img">
              ${getProductImageHTML(p, 44)}
            </div>
            <div>
              <div class="search-result-name">${highlightMatch(p.name, q)}</div>
              <div class="search-result-price">$${p.price.toFixed(2)} · ${meta.label || p.category}</div>
            </div>
          </a>`;
      }).join('');
    }, 180);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!input.closest('.search-wrapper')?.contains(e.target)) {
      dropdown.hidden = true;
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      input.value = '';
      dropdown.hidden = true;
    }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function highlightMatch(text, query) {
  const re = new RegExp(`(${escapeHtml(query)})`, 'gi');
  return escapeHtml(text).replace(re, '<mark style="background:var(--blue-light);color:var(--blue);border-radius:2px;">$1</mark>');
}

/* ── Toast ─────────────────────────────────────────────────── */
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ── Category Page Renderer ────────────────────────────────── */
function initCategoryPage(categoryId, basePath = '../') {
  const meta = CATEGORY_META[categoryId];
  if (!meta) return;

  // Set page title
  document.title = `${meta.label} — ElectroBasics`;

  // Hero
  const heroEl = document.getElementById('category-hero');
  if (heroEl) {
    heroEl.innerHTML = `
      <div class="category-page-hero" style="background: linear-gradient(135deg, ${meta.color} 0%, ${meta.color}cc 100%);">
        <span class="category-page-hero-icon">${meta.icon}</span>
        <div class="category-page-hero-content">
          <h1>${meta.label}</h1>
          <p>Browse our selection of ${meta.label.toLowerCase()} for your next project</p>
        </div>
      </div>`;
  }

  // Products
  const products = getProductsByCategory(categoryId);
  renderProductGrid('products-grid', products, basePath);

  // Count
  const countEl = document.getElementById('results-count');
  if (countEl) countEl.textContent = `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`;

  // Sidebar category links
  const sidebarLinks = document.querySelectorAll('.sidebar-cat-link');
  sidebarLinks.forEach(link => {
    if (link.dataset.cat === categoryId) link.classList.add('active');
  });
}
