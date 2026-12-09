'use strict';

const state = {
  user: { name: 'Alex Jameson', email: 'alex@email.com' },
  token: localStorage.getItem('greenbasket-token') || '',
  categories: [],
  products: [],
  featured: [],
  deals: [],
  category: 'All',
  search: '',
  organicOnly: true,
  selectedProduct: null,
  cart: []
};

const $ = (selector) => document.querySelector(selector);
const toast = $('#toast');

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function money(value) {
  return '$' + Number(value).toFixed(2);
}

function notify(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

async function api(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(state.token ? { Authorization: 'Bearer ' + state.token } : {}),
      ...(options.headers || {})
    }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

function setCategory(category) {
  state.category = category;
  document.querySelectorAll('[data-category]').forEach((button) => {
    button.classList.toggle('active', button.dataset.category === category);
  });
  renderProductList();
  renderFeatured();
}

function filteredProducts() {
  const query = state.search.toLowerCase().trim();
  return state.products.filter((product) => {
    const categoryMatch = state.category === 'All' || product.category === state.category;
    const searchMatch = !query || [product.name, product.category, product.origin, product.description]
      .some((value) => value.toLowerCase().includes(query));
    const organicMatch = !state.organicOnly || product.organic;
    return categoryMatch && searchMatch && organicMatch;
  });
}

function renderFeatured() {
  const matching = state.featured.filter((product) => {
    const categoryMatch = state.category === 'All' || product.category === state.category;
    const query = state.search.toLowerCase().trim();
    const searchMatch = !query || product.name.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });
  $('#featuredGrid').innerHTML = matching.length ? matching.map((product) => `
    <article class="featured-card" data-product="${escapeHTML(product.id)}" tabindex="0" role="button" aria-label="View ${escapeHTML(product.name)}">
      <div class="featured-card-image"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy"><span class="organic-tag">${product.organic ? 'ORGANIC' : 'FRESH'}</span></div>
      <div class="featured-card-copy"><strong>${escapeHTML(product.name)}</strong><span>${money(product.price)}</span></div>
    </article>
  `).join('') : '<p class="empty-products">No featured products in this category.</p>';
}

function renderProductList() {
  const matching = filteredProducts();
  $('#productList').innerHTML = matching.length ? matching.map((product) => `
    <article class="product-row">
      <button class="product-thumb" data-product="${escapeHTML(product.id)}" aria-label="View ${escapeHTML(product.name)}"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy"></button>
      <button class="product-info" data-product="${escapeHTML(product.id)}" aria-label="View ${escapeHTML(product.name)}">
        <strong>${escapeHTML(product.name)}</strong>
        <span class="organic-status">${product.organic ? 'Certified Organic' : 'Freshly baked'} · ${escapeHTML(product.origin)}</span>
      </button>
      <div class="product-buy"><strong>${money(product.price)}</strong><button class="add-product" data-add="${escapeHTML(product.id)}" aria-label="Add ${escapeHTML(product.name)} to basket">+</button></div>
    </article>
  `).join('') : '<div class="empty-products">No products found. Try another search or category.</div>';

  $('#listHeading').textContent = state.category === 'All' ? 'Fresh Picks' : state.category;
}

function renderCart(data) {
  state.cart = data.items || [];
  const count = Number(data.itemCount || 0);
  $('#headerCartCount').textContent = String(count);
  $('#cartCount').textContent = String(count);
  $('#cartItems').innerHTML = state.cart.length ? state.cart.map((item) => `
    <div class="cart-row" data-cart-row="${escapeHTML(item.productId)}">
      <img src="${escapeHTML(item.product.image)}" alt="${escapeHTML(item.product.name)}">
      <div class="cart-row-copy"><strong>${escapeHTML(item.product.name)}</strong><span>${money(item.product.price)} / ${escapeHTML(item.product.unit)}</span></div>
      <div class="quantity-control"><button data-quantity="-1" data-product-id="${escapeHTML(item.productId)}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-quantity="1" data-product-id="${escapeHTML(item.productId)}" aria-label="Increase quantity">+</button></div>
      <button class="remove-item" data-remove="${escapeHTML(item.productId)}" aria-label="Remove item">×</button>
    </div>
  `).join('') : '<div class="cart-empty">Your basket is empty.<br>Add some fresh goodness to get started.</div>';
  $('#cartSubtotal').textContent = money(data.subtotal || 0);
}

async function refreshCart() {
  const data = await api('/api/cart');
  renderCart(data);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  const input = modal.querySelector('input:not([type="checkbox"])');
  if (input) setTimeout(() => input.focus(), 70);
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.hidden = true;
}

async function openProduct(productId) {
  try {
    const data = await api('/api/products/' + encodeURIComponent(productId));
    const product = data.product;
    state.selectedProduct = product;
    $('#modalProductImage').src = product.image;
    $('#modalProductImage').alt = product.name;
    $('#modalProductCategory').textContent = (product.organic ? 'CERTIFIED ORGANIC · ' : 'FRESH · ') + product.category.toUpperCase();
    $('#modalProductName').textContent = product.name;
    $('#modalProductPrice').textContent = money(product.price) + ' /' + product.unit;
    $('#modalProductDescription').textContent = product.description;
    $('#modalProductOrigin').textContent = 'Grown in ' + product.origin;
    $('#modalProductRating').textContent = '★ ' + product.rating.toFixed(1) + ' · ' + product.stock + ' available';
    openModal('productModal');
  } catch (error) {
    notify(error.message);
  }
}

async function addToBasket(productId, quantity = 1) {
  try {
    const result = await api('/api/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
    await refreshCart();
    notify(result.message);
  } catch (error) {
    notify(error.message);
  }
}

async function updateBasketItem(productId, quantity) {
  try {
    if (quantity < 1) {
      await api('/api/cart/' + encodeURIComponent(productId), { method: 'DELETE' });
    } else {
      await api('/api/cart/' + encodeURIComponent(productId), {
        method: 'PATCH',
        body: JSON.stringify({ quantity })
      });
    }
    await refreshCart();
  } catch (error) {
    notify(error.message);
  }
}

async function login(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const payload = Object.fromEntries(new FormData(form).entries());
  button.disabled = true;
  button.textContent = 'Signing in...';
  $('#loginMessage').textContent = '';

  try {
    const result = await api('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    state.token = result.token;
    state.user = result.user;
    localStorage.setItem('greenbasket-token', result.token);
    $('#welcomeName').textContent = result.user.name;
    $('#loginMessage').textContent = result.message;
    notify('Welcome back, ' + result.user.name.split(' ')[0] + '!');
    if (window.matchMedia('(max-width: 700px)').matches) {
      $('.phone-dashboard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } catch (error) {
    $('#loginMessage').textContent = error.message;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Sign In <span>→</span>';
  }
}

async function checkout(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const payload = Object.fromEntries(new FormData(form).entries());
  button.disabled = true;
  button.textContent = 'Placing order...';
  $('#checkoutMessage').textContent = '';

  try {
    const result = await api('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    $('#checkoutMessage').textContent = result.message + ' Order: ' + result.order.id;
    await refreshCart();
    form.reset();
    notify('Your demo order is confirmed.');
    setTimeout(() => closeModal('checkoutModal'), 2400);
  } catch (error) {
    $('#checkoutMessage').textContent = error.message;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Place Demo Order <span>→</span>';
  }
}

function applySearch(value) {
  state.search = value;
  $('#dashboardSearchInput').value = value;
  $('#productsSearchInput').value = value;
  renderProductList();
  renderFeatured();
}

function bindEvents() {
  $('#loginForm').addEventListener('submit', login);
  $('#forgotPassword').addEventListener('click', () => notify('Password reset is a demo feature.'));

  $('#dashboardSearch').addEventListener('submit', (event) => event.preventDefault());
  $('#dashboardSearchInput').addEventListener('input', (event) => applySearch(event.target.value));
  $('#clearDashboardSearch').addEventListener('click', () => applySearch(''));

  $('#productsSearchForm').addEventListener('submit', (event) => event.preventDefault());
  $('#productsSearchInput').addEventListener('input', (event) => applySearch(event.target.value));
  $('#clearProductsSearch').addEventListener('click', () => applySearch(''));
  $('#productsSearchToggle').addEventListener('click', () => {
    const search = $('#productsSearchForm');
    search.classList.toggle('visible');
    if (search.classList.contains('visible')) $('#productsSearchInput').focus();
  });

  $('#dashboardCategories').addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (button) setCategory(button.dataset.category);
  });
  $('#productCategories').addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    setCategory(button.dataset.category);
    $('#products').scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('#dashboardAllCategories').addEventListener('click', () => setCategory('All'));
  $('#seeFeatured').addEventListener('click', () => {
    setCategory('All');
    $('#featured').scrollIntoView({ behavior: 'smooth', block: 'center' });
    notify('Showing featured organic picks.');
  });

  $('#shopDeal').addEventListener('click', () => {
    setCategory('Vegetables');
    $('#products').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.matchMedia('(max-width: 700px)').matches) $('.phone-products').scrollIntoView({ behavior: 'smooth', block: 'start' });
    notify('Fresh produce deal: use code FRESH30 at checkout.');
  });

  $('#featuredGrid').addEventListener('click', (event) => {
    const card = event.target.closest('[data-product]');
    if (card) openProduct(card.dataset.product);
  });
  $('#featuredGrid').addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-product]')) {
      event.preventDefault();
      openProduct(event.target.dataset.product);
    }
  });
  $('#productList').addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      addToBasket(addButton.dataset.add);
      return;
    }
    const productButton = event.target.closest('[data-product]');
    if (productButton) openProduct(productButton.dataset.product);
  });

  $('#staffPickAction').addEventListener('click', () => openProduct('wild-blueberries'));
  $('#modalAddToCart').addEventListener('click', async () => {
    if (!state.selectedProduct) return;
    await addToBasket(state.selectedProduct.id);
    closeModal('productModal');
  });

  $('#headerCart').addEventListener('click', () => openModal('cartModal'));
  $('#cartItems').addEventListener('click', async (event) => {
    const quantityButton = event.target.closest('[data-quantity]');
    if (quantityButton) {
      const current = state.cart.find((item) => item.productId === quantityButton.dataset.productId);
      if (current) await updateBasketItem(current.productId, current.quantity + Number(quantityButton.dataset.quantity));
      return;
    }
    const removeButton = event.target.closest('[data-remove]');
    if (removeButton) await updateBasketItem(removeButton.dataset.remove, 0);
  });
  $('#checkoutButton').addEventListener('click', () => {
    if (!state.cart.length) {
      notify('Your basket is empty.');
      return;
    }
    openModal('checkoutModal');
  });
  $('#checkoutForm').addEventListener('submit', checkout);

  $('#headerProfile').addEventListener('click', () => {
    notify(state.user.name + ' · ' + state.user.email);
  });
  $('#dashboardAvatar').addEventListener('click', () => {
    notify('Signed in as ' + state.user.name + '.');
  });

  document.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => closeModal(button.dataset.close));
  });
  document.querySelectorAll('.modal-backdrop').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) modal.hidden = true;
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop').forEach((modal) => { modal.hidden = true; });
  });

  document.querySelectorAll('[data-nav]').forEach((button) => {
    button.addEventListener('click', () => {
      const nav = button.dataset.nav;
      document.querySelectorAll('[data-nav]').forEach((item) => item.classList.toggle('active', item.dataset.nav === nav));
      if (nav === 'products') {
        $('.phone-products').scrollIntoView({ behavior: 'smooth', block: 'center' });
        $('#products').scrollTo({ top: 0, behavior: 'smooth' });
      } else if (nav === 'payments') {
        openModal('cartModal');
      } else if (nav === 'profile') {
        notify(state.user.name + ' · ' + state.user.email);
      } else {
        $('.phone-dashboard').scrollIntoView({ behavior: 'smooth', block: 'center' });
        $('#dashboard').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  $('#organicOnly').addEventListener('change', (event) => {
    state.organicOnly = event.target.checked;
    renderProductList();
  });
}

async function initialize() {
  bindEvents();
  try {
    const [productData, featuredData, categoryData, dealData, cartData, profileData] = await Promise.all([
      api('/api/products'),
      api('/api/featured'),
      api('/api/categories'),
      api('/api/deals'),
      api('/api/cart'),
      api('/api/profile')
    ]);
    state.products = productData.products;
    state.featured = featuredData.products;
    state.categories = categoryData.categories;
    state.deals = dealData.deals;
    state.user = profileData.user;
    $('#welcomeName').textContent = state.user.name;
    renderFeatured();
    renderProductList();
    renderCart(cartData);
  } catch (error) {
    $('#productList').innerHTML = '<div class="empty-products">Fresh picks are taking a little break. Refresh to try again.</div>';
    notify(error.message);
  }
}

document.addEventListener('DOMContentLoaded', initialize);
