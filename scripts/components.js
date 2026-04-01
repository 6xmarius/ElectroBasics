/* ============================================================
   ElectroBasics — Shared Components
   Header & Footer injection
   ============================================================ */

const CATEGORY_NAV = [
  { id: 'starter-kits',     label: 'Starter Kits',     icon: '🧰', count: 5 },
  { id: 'microcontrollers', label: 'Microcontrollers', icon: '🔧', count: 5 },
  { id: 'sensors',          label: 'Sensors',          icon: '📡', count: 7 },
  { id: 'modules',          label: 'Modules',          icon: '⚡', count: 6 },
  { id: 'robotics',         label: 'Robotics',         icon: '🤖', count: 3 },
  { id: 'tools',            label: 'Tools',            icon: '🔩', count: 4 },
];

function getHeaderHTML(basePath = '', activeNav = '') {
  const navLinks = [
    { href: `${basePath}index.html`,            id: 'home',   label: 'Home' },
    { href: null,                               id: 'shop',   label: 'Shop', dropdown: true },
    { href: `${basePath}pages/learn.html`,      id: 'learn',  label: 'Learn' },
    { href: `${basePath}pages/about.html`,      id: 'about',  label: 'About' },
    { href: `${basePath}pages/contact.html`,    id: 'contact',label: 'Contact' },
  ];

  const dropdownItems = CATEGORY_NAV.map(c => `
    <a href="${basePath}pages/${c.id}.html" class="dropdown-link">
      <span class="dropdown-icon">${c.icon}</span>
      ${c.label}
    </a>
  `).join('');

  const navItemsHTML = navLinks.map(n => {
    if (n.dropdown) {
      return `
        <li class="nav-item">
          <a class="nav-link ${activeNav === 'shop' ? 'active' : ''}" href="#" role="button" aria-haspopup="true">
            Shop
            <svg class="chevron" viewBox="0 0 16 16"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
          </a>
          <div class="dropdown">
            ${dropdownItems}
          </div>
        </li>`;
    }
    return `
      <li class="nav-item">
        <a class="nav-link ${activeNav === n.id ? 'active' : ''}" href="${n.href}">${n.label}</a>
      </li>`;
  }).join('');

  const mobileCatLinks = CATEGORY_NAV.map(c => `
    <a href="${basePath}pages/${c.id}.html" class="mobile-nav-link">${c.icon} ${c.label}</a>
  `).join('');

  return `
<header class="header" id="main-header">
  <div class="container header-inner">
    <a href="${basePath}index.html" class="logo">
      <div class="logo-icon">EB</div>
      <span class="logo-text">Electro<span>Basics</span></span>
    </a>

    <nav aria-label="Main navigation">
      <ul class="main-nav">${navItemsHTML}</ul>
    </nav>

    <div class="search-wrapper" style="position:relative;">
      <div class="search-bar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input type="search" id="header-search" placeholder="Search products…" autocomplete="off" aria-label="Search products">
      </div>
      <div class="search-results-dropdown" id="search-dropdown" hidden></div>
    </div>

    <div class="header-actions">
      <button class="icon-btn" id="cart-btn" aria-label="Open cart">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <span class="cart-badge" id="cart-count">0</span>
      </button>
      <button class="hamburger" id="hamburger-btn" aria-label="Toggle mobile menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="mobile-nav" id="mobile-nav" role="navigation" aria-label="Mobile navigation">
  <div class="mobile-nav-links">
    <a href="${basePath}index.html" class="mobile-nav-link">🏠 Home</a>
    <div class="mobile-nav-divider">Shop by Category</div>
    ${mobileCatLinks}
    <div class="mobile-nav-divider">More</div>
    <a href="${basePath}pages/learn.html" class="mobile-nav-link">📚 Learn</a>
    <a href="${basePath}pages/about.html" class="mobile-nav-link">💡 About</a>
    <a href="${basePath}pages/contact.html" class="mobile-nav-link">✉️ Contact</a>
  </div>
</div>
`;
}

function getCartHTML() {
  return `
<div class="cart-overlay" id="cart-overlay"></div>
<aside class="cart-sidebar" id="cart-sidebar" aria-label="Shopping cart">
  <div class="cart-header">
    <h3>🛒 Your Cart</h3>
    <button class="cart-close" id="cart-close-btn" aria-label="Close cart">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
  </div>
  <div class="cart-items" id="cart-items-list"></div>
  <div class="cart-footer" id="cart-footer" hidden>
    <div class="cart-subtotal">
      <span class="cart-subtotal-label">Subtotal</span>
      <span class="cart-subtotal-value" id="cart-subtotal">$0.00</span>
    </div>
    <button class="btn btn-primary btn-full btn-lg" onclick="handleCheckout()">Proceed to Checkout</button>
    <p class="cart-note">🔒 Secure checkout · Free shipping over $35</p>
  </div>
</aside>
`;
}

function getFooterHTML(basePath = '') {
  return `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="${basePath}index.html" class="logo" style="margin-bottom: 1rem;">
          <div class="logo-icon">EB</div>
          <span class="logo-text">Electro<span>Basics</span></span>
        </a>
        <p>Making electronics simple, fun, and accessible for beginners, students, and hobbyists everywhere.</p>
        <div class="footer-social">
          <a href="#" class="social-link" aria-label="YouTube" title="YouTube">▶</a>
          <a href="#" class="social-link" aria-label="GitHub" title="GitHub">⌥</a>
          <a href="#" class="social-link" aria-label="Discord" title="Discord">◈</a>
          <a href="#" class="social-link" aria-label="Instagram" title="Instagram">◎</a>
        </div>
      </div>

      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul class="footer-links">
          <li><a href="${basePath}index.html">Home</a></li>
          <li><a href="${basePath}pages/learn.html">Learn</a></li>
          <li><a href="${basePath}pages/about.html">About Us</a></li>
          <li><a href="${basePath}pages/contact.html">Contact</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Shop</h4>
        <ul class="footer-links">
          <li><a href="${basePath}pages/starter-kits.html">Starter Kits</a></li>
          <li><a href="${basePath}pages/microcontrollers.html">Microcontrollers</a></li>
          <li><a href="${basePath}pages/sensors.html">Sensors</a></li>
          <li><a href="${basePath}pages/modules.html">Modules</a></li>
          <li><a href="${basePath}pages/robotics.html">Robotics</a></li>
          <li><a href="${basePath}pages/tools.html">Tools</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Support</h4>
        <ul class="footer-links">
          <li><a href="${basePath}pages/learn.html">Tutorials</a></li>
          <li><a href="${basePath}pages/contact.html">Help Center</a></li>
          <li><a href="#">Shipping Info</a></li>
          <li><a href="#">Returns Policy</a></li>
          <li><a href="#">Privacy Policy</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} ElectroBasics. All rights reserved. Built with ❤️ for makers.</p>
      <div class="footer-bottom-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Cookies</a>
      </div>
    </div>
  </div>
</footer>
`;
}

function getToastContainerHTML() {
  return `<div id="toast-container" role="alert" aria-live="polite"></div>`;
}

/**
 * Inject header, footer, cart and toast container into page.
 * @param {Object} options
 * @param {string} options.basePath - relative path back to root ('', '../')
 * @param {string} options.activeNav - nav item id to mark active
 */
function initComponents({ basePath = '', activeNav = '' } = {}) {
  // Header
  const headerEl = document.getElementById('header-placeholder');
  if (headerEl) {
    headerEl.outerHTML = getHeaderHTML(basePath, activeNav);
  }

  // Footer
  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) {
    footerEl.outerHTML = getFooterHTML(basePath);
  }

  // Cart
  const cartEl = document.getElementById('cart-placeholder');
  if (cartEl) {
    cartEl.outerHTML = getCartHTML();
  } else {
    // Append to body if no placeholder
    const cartDiv = document.createElement('div');
    cartDiv.innerHTML = getCartHTML();
    document.body.appendChild(cartDiv);
  }

  // Toast
  if (!document.getElementById('toast-container')) {
    document.body.insertAdjacentHTML('beforeend', getToastContainerHTML());
  }
}
