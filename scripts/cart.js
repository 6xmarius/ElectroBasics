/* ============================================================
   ElectroBasics — Cart
   localStorage-based shopping cart
   ============================================================ */

const CART_KEY = 'eb_cart';

/* ── State ─────────────────────────────────────────────────── */
let cart = loadCart();

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* ── Core Operations ───────────────────────────────────────── */
function addToCart(productId, qty = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 99);
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart();
  updateCartUI();
  showToast(`✅ "${product.name}" added to cart!`, 'success');
  bumpCartBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, qty) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  if (qty <= 0) {
    removeFromCart(productId);
    return;
  }
  item.qty = Math.min(qty, 99);
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = getProductById(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/* ── UI Updates ────────────────────────────────────────────── */
function updateCartUI() {
  updateCartBadge();
  renderCartItems();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

function bumpCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  badge.classList.remove('bump');
  void badge.offsetWidth; // reflow
  badge.classList.add('bump');
}

function renderCartItems() {
  const list = document.getElementById('cart-items-list');
  const footer = document.getElementById('cart-footer');
  const subtotalEl = document.getElementById('cart-subtotal');
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <p style="margin-top:.5rem;font-size:.8rem;color:var(--gray-400)">Add some products to get started!</p>
      </div>`;
    if (footer) footer.hidden = true;
    return;
  }

  list.innerHTML = cart.map(item => {
    const p = getProductById(item.id);
    if (!p) return '';
    const imgHTML = getProductImageHTML(p, 60);
    return `
      <div class="cart-item" data-id="${p.id}">
        <div class="cart-item-img">${imgHTML}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">$${(p.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQty('${p.id}', ${item.qty - 1})" aria-label="Decrease">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty('${p.id}', ${item.qty + 1})" aria-label="Increase">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${p.id}')" aria-label="Remove ${p.name} from cart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
          </svg>
        </button>
      </div>`;
  }).join('');

  if (footer) footer.hidden = false;
  if (subtotalEl) subtotalEl.textContent = `$${getCartTotal().toFixed(2)}`;
}

/* ── Sidebar Toggle ────────────────────────────────────────── */
function openCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  renderCartItems();
  sidebar?.classList.add('open');
  overlay?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  sidebar?.classList.remove('open');
  overlay?.classList.remove('open');
  document.body.style.overflow = '';
}

function handleCheckout() {
  showToast('🚧 Checkout coming soon! This is a demo.', 'info');
}

/* ── Init ──────────────────────────────────────────────────── */
function initCart() {
  // Cart button
  document.addEventListener('click', (e) => {
    const cartBtn = e.target.closest('#cart-btn');
    if (cartBtn) { openCart(); return; }

    const closeBtn = e.target.closest('#cart-close-btn');
    if (closeBtn) { closeCart(); return; }

    const overlay = e.target.closest('#cart-overlay');
    if (overlay) { closeCart(); return; }
  });

  // ESC to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });

  updateCartUI();
}
