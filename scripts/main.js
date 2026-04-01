/* ============================================================
   ElectroBasics — Main App Bootstrap
   ============================================================ */

/**
 * Called from each page with its specific options.
 * @param {Object} opts
 * @param {string} opts.basePath  - '' for root, '../' for /pages/
 * @param {string} opts.activeNav - active nav item id
 * @param {string} opts.page      - page identifier for page-specific init
 * @param {*}      opts.data      - optional page data (category id, product id, etc.)
 */
function initPage(opts = {}) {
  const { basePath = '', activeNav = '', page = '', data = null } = opts;

  // 1. Inject shared components
  initComponents({ basePath, activeNav });

  // 2. Init cart
  initCart();

  // 3. Init search
  initSearchDropdown(basePath);

  // 4. Scroll effects
  initScrollEffects();

  // 5. Mobile hamburger
  initMobileMenu();

  // 6. Page-specific init
  switch (page) {
    case 'home':       initHomePage(basePath);        break;
    case 'category':   initCategoryPage(data, basePath); break;
    case 'product':    initProductPage(basePath);     break;
    case 'learn':      initLearnPage(basePath);       break;
    case 'contact':    initContactPage();             break;
    case 'about':                                     break; // static
  }
}

/* ── Scroll effects ────────────────────────────────────────── */
function initScrollEffects() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile menu ───────────────────────────────────────────── */
function initMobileMenu() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#hamburger-btn');
    if (!btn) return;
    const nav = document.getElementById('mobile-nav');
    const isOpen = nav?.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile nav on link click
  document.addEventListener('click', (e) => {
    if (e.target.closest('#mobile-nav a')) {
      document.getElementById('mobile-nav')?.classList.remove('open');
      document.getElementById('hamburger-btn')?.classList.remove('open');
    }
  });
}

/* ── Home Page ─────────────────────────────────────────────── */
function initHomePage(basePath) {
  // Featured products
  renderProductGrid('featured-products-grid', getFeaturedProducts(8), basePath);

  // Tutorial cards
  const tutorialsEl = document.getElementById('home-tutorials-grid');
  if (tutorialsEl && typeof TUTORIALS !== 'undefined') {
    tutorialsEl.innerHTML = TUTORIALS.slice(0, 3).map(t => renderTutorialCard(t, basePath)).join('');
  }

  // Animate hero stats
  animateCounters();

  // Newsletter form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      if (email) {
        showToast('🎉 Thanks for subscribing!', 'success');
        newsletterForm.reset();
      }
    });
  }

  // FAQ accordion
  initFAQ();
}

/* ── Product Detail Page ───────────────────────────────────── */
function initProductPage(basePath) {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  if (!productId) {
    document.getElementById('product-content')?.insertAdjacentHTML('afterbegin',
      `<div style="text-align:center;padding:4rem;color:var(--gray-500)">
        <div style="font-size:3rem">😕</div>
        <h2 style="margin:1rem 0 .5rem">Product not found</h2>
        <a href="../index.html" class="btn btn-primary" style="margin-top:1rem">Back to Home</a>
      </div>`
    );
    return;
  }

  const product = getProductById(productId);
  if (!product) return;

  const meta = CATEGORY_META[product.category] || {};
  document.title = `${product.name} — ElectroBasics`;

  // Breadcrumb
  const bc = document.getElementById('breadcrumb');
  if (bc) {
    bc.innerHTML = `
      <a href="../index.html">Home</a>
      <span class="sep">›</span>
      <a href="${product.category}.html">${meta.label || product.category}</a>
      <span class="sep">›</span>
      <span class="current" style="color:var(--gray-700)">${product.name}</span>`;
  }

  // Main image
  const mainImg = document.getElementById('product-main-img');
  if (mainImg) {
    mainImg.innerHTML = `<span style="font-size:7rem">${meta.icon || '📦'}</span>
      <div style="position:absolute;inset:0;background:linear-gradient(135deg,${meta.bg || '#e8f2ff'} 0%,${meta.color || '#007BFF'}20 100%);z-index:-1;"></div>`;
  }

  // Category tag
  const catTag = document.getElementById('product-category-tag');
  if (catTag) catTag.textContent = `${meta.icon || ''} ${meta.label || product.category}`;

  // Title
  const titleEl = document.getElementById('product-title');
  if (titleEl) titleEl.textContent = product.name;

  // Rating
  const ratingEl = document.getElementById('product-rating');
  if (ratingEl) {
    ratingEl.innerHTML = `
      <div class="stars">${renderStars(product.rating)}</div>
      <span class="rating-value">${product.rating}</span>
      <span class="rating-count">(${product.reviews.toLocaleString()} reviews)</span>`;
  }

  // Price
  const priceEl = document.getElementById('product-price');
  if (priceEl) {
    const discount = calcDiscount(product.price, product.originalPrice);
    priceEl.innerHTML = `
      <span class="price-current">$${product.price.toFixed(2)}</span>
      ${product.originalPrice ? `<span class="price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
      ${discount ? `<span class="price-save">Save ${discount}%</span>` : ''}`;
  }

  // Description
  const descEl = document.getElementById('product-description');
  if (descEl) descEl.textContent = product.description;

  // Features
  const featuresEl = document.getElementById('product-features');
  if (featuresEl && product.features) {
    featuresEl.innerHTML = product.features.map(f => `
      <li class="product-feature-item">
        <span class="feature-check">✓</span>
        ${f}
      </li>`).join('');
  }

  // Add to cart button
  const addBtn = document.getElementById('add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const qty = parseInt(document.getElementById('product-qty')?.value || 1);
      addToCart(product.id, qty);
      openCart();
    });
  }

  // Qty stepper
  initQtyStepper();

  // Tabs
  initTabs();

  // Related products
  const relatedEl = document.getElementById('related-products-grid');
  if (relatedEl) {
    const related = PRODUCTS
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
    renderProductGrid('related-products-grid', related, basePath);
  }

  // Badge
  const badgeEl = document.getElementById('product-badge');
  if (badgeEl && product.badge) badgeEl.innerHTML = getBadgeHTML(product.badge);
}

/* ── Learn Page ────────────────────────────────────────────── */
function initLearnPage(basePath) {
  if (typeof TUTORIALS === 'undefined') return;

  const grid = document.getElementById('tutorials-grid');
  if (!grid) return;

  let activeCategory = 'All';

  function render() {
    const filtered = activeCategory === 'All'
      ? TUTORIALS
      : TUTORIALS.filter(t => t.category === activeCategory);
    grid.innerHTML = filtered.map(t => renderTutorialCard(t, basePath)).join('');
  }

  // Filter tabs
  document.querySelectorAll('.learn-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      document.querySelectorAll('.learn-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });

  render();
}

/* ── Contact Page ──────────────────────────────────────────── */
function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      showToast('✅ Message sent! We\'ll reply within 24 hours.', 'success', 5000);
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Send Message';
    }, 1200);
  });
}

/* ── Helpers ───────────────────────────────────────────────── */
function initQtyStepper() {
  const minus = document.getElementById('qty-minus');
  const plus  = document.getElementById('qty-plus');
  const val   = document.getElementById('product-qty');
  if (!minus || !plus || !val) return;

  minus.addEventListener('click', () => {
    val.value = Math.max(1, parseInt(val.value) - 1);
  });
  plus.addEventListener('click', () => {
    val.value = Math.min(99, parseInt(val.value) + 1);
  });
}

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${target}`)?.classList.add('active');
    });
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, 20);
  });
}

/* ── Intersection Observer for fade-in ────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('fade-in-up');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.product-card, .category-card, .tutorial-card, .info-card, .value-card, .team-card')
    .forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });
});
