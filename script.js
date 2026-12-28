/**
 * LUXORA FASHION — E-Commerce Frontend Engine
 * Built by Prashant Web Studio
 * Pure Vanilla JavaScript with LocalStorage persistence
 */

(function () {
  "use strict";

  const cfg = window.LUXORA_CONFIG;
  if (!cfg) {
    console.error("LUXORA_CONFIG missing. Ensure config.js loads before script.js.");
    return;
  }

  const STORAGE = {
    CART: "luxora_cart_v1",
    WISHLIST: "luxora_wishlist_v1",
    RECENT: "luxora_recent_v1"
  };

  let state = {
    category: "All",
    search: "",
    sort: "featured",
    cart: readJSON(STORAGE.CART, []),
    wishlist: readJSON(STORAGE.WISHLIST, []),
    recent: readJSON(STORAGE.RECENT, []),
    activeProduct: null,
    selectedSize: "",
    modalQty: 1
  };

  const $ = (id) => document.getElementById(id);

  function readJSON(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }

  function money(n) {
    return `${cfg.currency} ${Number(n).toLocaleString("en-IN")}`;
  }

  function discountPct(p) {
    if (!p.oldPrice || p.oldPrice <= p.price) return 0;
    return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
  }

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => t.classList.remove("show"), 2300);
  }

  function applyThemeAndBrand() {
    const r = document.documentElement.style;
    r.setProperty("--black", cfg.theme.black);
    r.setProperty("--white", cfg.theme.white);
    r.setProperty("--beige", cfg.theme.beige);
    r.setProperty("--beige-dark", cfg.theme.beigeDark);
    r.setProperty("--grey-light", cfg.theme.greyLight);
    r.setProperty("--grey-border", cfg.theme.greyBorder);
    r.setProperty("--grey-text", cfg.theme.greyText);

    document.title = `${cfg.brand.name} — ${cfg.brand.tagline}`;
    $("announcementBar").textContent = cfg.brand.announcement;
    $("mobileTagline").textContent = cfg.brand.tagline;

    if (cfg.brand.logoImage) {
      $("brandLogoLink").innerHTML = `<img src="${cfg.brand.logoImage}" alt="${cfg.brand.name}" />`;
    } else {
      $("brandLogoText").textContent = cfg.brand.shortName;
    }

    $("heroMedia").style.backgroundImage = `url('${cfg.banners.heroImage}')`;
    $("heroHeadline").textContent = cfg.banners.heroHeadline;
    $("heroSubtext").textContent = cfg.banners.heroSubtext;
    $("promoMedia").style.backgroundImage = `url('${cfg.banners.promoImage}')`;
    $("promoEyebrow").textContent = cfg.banners.promoEyebrow;
    $("promoTitle").textContent = cfg.banners.promoTitle;
    $("promoText").textContent = cfg.banners.promoText;

    $("footerBrand").textContent = cfg.brand.name;
    $("footerTagline").textContent = cfg.brand.tagline;
    $("footerCopyName").textContent = cfg.brand.name;
    $("footerAddress").textContent = cfg.contact.address;
    $("footerPhone").textContent = cfg.contact.phoneDisplay;
    $("footerEmail").textContent = cfg.contact.email;
    $("footerDelivery").textContent = cfg.contact.deliveryInfo;
    $("waPlaceholderLabel").textContent = cfg.contact.whatsappDisplay;
    $("devCredit").textContent = cfg.brand.developerCredit;
    $("currentYear").textContent = new Date().getFullYear();
  }

  function productCardHTML(p) {
    const off = discountPct(p);
    const wished = state.wishlist.includes(p.id);
    return `
      <article class="product-card">
        <div class="product-img-wrap" data-open-product="${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="card-badges">
            ${p.isNew ? `<span class="badge-tag">New</span>` : ""}
            ${off > 0 ? `<span class="badge-tag sale">-${off}%</span>` : ""}
          </div>
          <button
            type="button"
            class="wish-btn ${wished ? "active" : ""}"
            data-toggle-wish="${p.id}"
            aria-label="${wished ? "Remove from wishlist" : "Add to wishlist"}"
          >
            ${wished ? "&#9829;" : "&#9825;"}
          </button>
        </div>
        <div class="product-info">
          <span class="product-cat">${p.category}</span>
          <h3 class="product-name" data-open-product="${p.id}">${p.name}</h3>
          <div class="price-row">
            <strong>${money(p.price)}</strong>
            ${p.oldPrice ? `<del class="price-old">${money(p.oldPrice)}</del>` : ""}
          </div>
          <button type="button" class="card-quick-btn" data-open-product="${p.id}">
            Select Size / View
          </button>
        </div>
      </article>
    `;
  }

  function renderCollections() {
    $("collectionsGrid").innerHTML = cfg.collections
      .map(
        (c) => `
        <button type="button" class="collection-card" data-jump-cat="${c.category}">
          <img src="${c.image}" alt="${c.title}" loading="lazy" />
          <div class="collection-overlay">
            <h3>${c.title}</h3>
            <p>${c.subtitle}</p>
          </div>
        </button>`
      )
      .join("");
  }

  function renderHomeCarousels() {
    $("trendingGrid").innerHTML = cfg.products.filter((p) => p.isTrending).slice(0, 4).map(productCardHTML).join("");
    $("newArrivalsGrid").innerHTML = cfg.products.filter((p) => p.isNew).slice(0, 4).map(productCardHTML).join("");
    $("bestSellersGrid").innerHTML = cfg.products.filter((p) => p.isBestSeller).slice(0, 4).map(productCardHTML).join("");
  }

  function renderCategoryBar() {
    $("categoryBar").innerHTML = cfg.categories
      .map(
        (cat) => `
        <button type="button" role="tab" aria-selected="${cat === state.category}" class="cat-pill ${cat === state.category ? "active" : ""}" data-cat="${cat}">
          ${cat}
        </button>`
      )
      .join("");
  }

  function renderCatalog() {
    const q = state.search.trim().toLowerCase();
    let list = cfg.products.filter((p) => {
      const matchCat = state.category === "All" || p.category === state.category;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "popular") list.sort((a, b) => b.popularity - a.popularity);
    if (state.sort === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    $("resultsMeta").textContent = `Showing ${list.length} of ${cfg.products.length} demo products`;
    $("catalogGrid").innerHTML = list.map(productCardHTML).join("");
    $("catalogEmpty").classList.toggle("hidden", list.length > 0);
  }

  function renderReviews() {
    $("reviewsGrid").innerHTML = cfg.reviews
      .map(
        (r) => `
        <article class="review-card">
          <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="review-text">"${r.text}"</p>
          <div class="review-author">
            <strong>${r.name}</strong>
            <span>${r.label}</span>
          </div>
        </article>`
      )
      .join("");
  }

  function renderRecentlyViewed() {
    const items = state.recent
      .map((id) => cfg.products.find((p) => p.id === id))
      .filter(Boolean)
      .slice(0, 4);
    $("recentlyViewedSection").classList.toggle("hidden", items.length === 0);
    $("recentlyViewedGrid").innerHTML = items.map(productCardHTML).join("");
  }

  // --- MODAL ---
  function openProductModal(id) {
    const p = cfg.products.find((x) => x.id === id);
    if (!p) return;

    state.activeProduct = p;
    state.selectedSize = p.sizes[0];
    state.modalQty = 1;

    // Save recently viewed
    state.recent = [p.id, ...state.recent.filter((rid) => rid !== p.id)].slice(0, 6);
    writeJSON(STORAGE.RECENT, state.recent);
    renderRecentlyViewed();

    $("modalImg").src = p.image;
    $("modalImg").alt = p.name;
    $("modalCat").textContent = p.category;
    $("modalTitle").textContent = p.name;
    $("modalPrice").textContent = money(p.price);
    $("modalOldPrice").textContent = p.oldPrice ? money(p.oldPrice) : "";
    const off = discountPct(p);
    $("modalDiscount").textContent = off > 0 ? `-${off}% OFF` : "";
    $("modalDiscount").classList.toggle("hidden", off <= 0);
    $("modalDesc").textContent = p.description;
    $("modalDetails").innerHTML = p.details.map((d) => `<li>${d}</li>`).join("");
    $("modalQtyVal").textContent = "1";
    renderModalSizes();
    updateModalWishBtn();

    $("productModal").classList.add("open");
    $("productModal").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    $("productModal").classList.remove("open");
    $("productModal").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderModalSizes() {
    if (!state.activeProduct) return;
    $("modalSizes").innerHTML = state.activeProduct.sizes
      .map(
        (s) => `
        <button type="button" class="size-btn ${s === state.selectedSize ? "active" : ""}" data-size="${s}">${s}</button>`
      )
      .join("");
  }

  function updateModalWishBtn() {
    if (!state.activeProduct) return;
    const wished = state.wishlist.includes(state.activeProduct.id);
    $("modalWishlistBtn").textContent = wished ? "Remove from Wishlist" : "Save to Wishlist";
  }

  // --- WISHLIST ---
  function toggleWishlist(id) {
    if (state.wishlist.includes(id)) {
      state.wishlist = state.wishlist.filter((w) => w !== id);
      showToast("Removed from wishlist");
    } else {
      state.wishlist.push(id);
      showToast("Saved to wishlist");
    }
    writeJSON(STORAGE.WISHLIST, state.wishlist);
    updateWishlistUI();
    renderHomeCarousels();
    renderCatalog();
    renderRecentlyViewed();
    updateModalWishBtn();
  }

  function updateWishlistUI() {
    $("wishlistCount").textContent = state.wishlist.length;
    const items = state.wishlist.map((id) => cfg.products.find((p) => p.id === id)).filter(Boolean);
    $("wishlistEmptyState").classList.toggle("hidden", items.length > 0);
    $("wishlistItemsList").innerHTML = items
      .map(
        (p) => `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <p class="cart-item-title">${p.name}</p>
            <p class="cart-item-meta">${money(p.price)}</p>
            <div class="cart-item-controls">
              <button type="button" class="link-btn" data-open-product="${p.id}">Select Size</button>
              <button type="button" class="remove-link" data-toggle-wish="${p.id}">Remove</button>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  // --- CART ---
  function addToCart(product, size, qty) {
    const key = `${product.id}__${size}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        qty
      });
    }
    writeJSON(STORAGE.CART, state.cart);
    renderCart();
    showToast(`Added "${product.name}" (${size}) to cart`);
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((i) => i.key !== key);
    writeJSON(STORAGE.CART, state.cart);
    renderCart();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    writeJSON(STORAGE.CART, state.cart);
    renderCart();
  }

  function getTotals() {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const delivery =
      state.cart.length === 0 || subtotal >= cfg.freeDeliveryThreshold
        ? 0
        : cfg.standardDeliveryFee;
    return { subtotal, delivery, total: subtotal + delivery };
  }

  function renderCart() {
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    $("cartCount").textContent = totalCount;
    $("cartSubCount").textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;

    const isEmpty = state.cart.length === 0;
    $("cartEmptyState").classList.toggle("hidden", !isEmpty);
    $("cartSummaryBox").classList.toggle("hidden", isEmpty);
    if (isEmpty) $("checkoutForm").classList.add("hidden");

    $("cartItemsList").innerHTML = state.cart
      .map(
        (i) => `
        <div class="cart-item">
          <img src="${i.image}" alt="${i.name}" />
          <div>
            <p class="cart-item-title">${i.name}</p>
            <p class="cart-item-meta">Size: ${i.size} &bull; ${money(i.price)}</p>
            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button type="button" data-cart-qty="${i.key}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
                <span>${i.qty}</span>
                <button type="button" data-cart-qty="${i.key}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-link" data-cart-remove="${i.key}">Remove</button>
            </div>
          </div>
        </div>`
      )
      .join("");

    const { subtotal, delivery, total } = getTotals();
    $("cartSubtotal").textContent = money(subtotal);
    $("cartDelivery").textContent = delivery === 0 && !isEmpty ? "Free" : money(delivery);
    $("cartTotal").textContent = money(total);
  }

  // --- DRAWER HELPERS ---
  function toggleDrawer(drawerId, backdropId, open) {
    $(drawerId).classList.toggle("open", open);
    $(backdropId).classList.toggle("open", open);
    $(drawerId).setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  // --- EVENTS ---
  function bindEvents() {
    // Loader
    window.addEventListener("load", () => {
      setTimeout(() => $("pageLoader").classList.add("hide"), 350);
    });

    // Mobile Nav
    $("mobileMenuBtn").addEventListener("click", () => toggleDrawer("mobileDrawer", "navBackdrop", true));
    $("closeMobileMenuBtn").addEventListener("click", () => toggleDrawer("mobileDrawer", "navBackdrop", false));
    $("navBackdrop").addEventListener("click", () => toggleDrawer("mobileDrawer", "navBackdrop", false));
    $("mobileDrawer").addEventListener("click", (e) => {
      if (e.target.tagName === "A") toggleDrawer("mobileDrawer", "navBackdrop", false);
    });

    // Search bar
    $("openSearchBtn").addEventListener("click", () => {
      $("headerSearchBar").classList.toggle("open");
      $("globalSearchInput").focus();
    });
    $("closeSearchBtn").addEventListener("click", () => $("headerSearchBar").classList.remove("open"));
    $("globalSearchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      $("catalogSearch").value = state.search;
      renderCatalog();
    });
    $("globalSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        $("headerSearchBar").classList.remove("open");
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
      }
    });

    $("catalogSearch").addEventListener("input", (e) => {
      state.search = e.target.value;
      $("globalSearchInput").value = state.search;
      renderCatalog();
    });

    $("sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    // Cart & Wishlist drawers
    $("openCartBtn").addEventListener("click", () => toggleDrawer("cartDrawer", "cartBackdrop", true));
    $("closeCartBtn").addEventListener("click", () => toggleDrawer("cartDrawer", "cartBackdrop", false));
    $("cartBackdrop").addEventListener("click", () => toggleDrawer("cartDrawer", "cartBackdrop", false));
    $("continueShoppingBtn").addEventListener("click", () => toggleDrawer("cartDrawer", "cartBackdrop", false));
    $("continueShoppingBtn2").addEventListener("click", () => toggleDrawer("cartDrawer", "cartBackdrop", false));

    $("openWishlistBtn").addEventListener("click", () => toggleDrawer("wishlistDrawer", "wishlistBackdrop", true));
    $("closeWishlistBtn").addEventListener("click", () => toggleDrawer("wishlistDrawer", "wishlistBackdrop", false));
    $("wishlistBackdrop").addEventListener("click", () => toggleDrawer("wishlistDrawer", "wishlistBackdrop", false));

    // Checkout switch
    $("proceedCheckoutBtn").addEventListener("click", () => {
      $("cartSummaryBox").classList.add("hidden");
      $("checkoutForm").classList.remove("hidden");
    });
    $("backToCartBtn").addEventListener("click", () => {
      $("checkoutForm").classList.add("hidden");
      $("cartSummaryBox").classList.remove("hidden");
    });

    // Modal controls
    $("closeProductModal").addEventListener("click", closeProductModal);
    $("productModal").addEventListener("click", (e) => {
      if (e.target === $("productModal")) closeProductModal();
    });
    $("modalQtyMinus").addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        $("modalQtyVal").textContent = state.modalQty;
      }
    });
    $("modalQtyPlus").addEventListener("click", () => {
      state.modalQty += 1;
      $("modalQtyVal").textContent = state.modalQty;
    });
    $("modalAddCartBtn").addEventListener("click", () => {
      if (!state.activeProduct) return;
      addToCart(state.activeProduct, state.selectedSize, state.modalQty);
      closeProductModal();
      toggleDrawer("cartDrawer", "cartBackdrop", true);
    });
    $("modalWishlistBtn").addEventListener("click", () => {
      if (state.activeProduct) toggleWishlist(state.activeProduct.id);
    });

    // Delegated clicks
    document.addEventListener("click", (e) => {
      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }
      const openProd = e.target.closest("[data-open-product]");
      if (openProd) {
        toggleDrawer("wishlistDrawer", "wishlistBackdrop", false);
        openProductModal(openProd.dataset.openProduct);
        return;
      }
      const sizeBtn = e.target.closest("[data-size]");
      if (sizeBtn) {
        state.selectedSize = sizeBtn.dataset.size;
        renderModalSizes();
        return;
      }
      const catPill = e.target.closest("[data-cat]");
      if (catPill) {
        state.category = catPill.dataset.cat;
        renderCategoryBar();
        renderCatalog();
        return;
      }
      const jumpCat = e.target.closest("[data-jump-cat]");
      if (jumpCat) {
        state.category = jumpCat.dataset.jumpCat;
        renderCategoryBar();
        renderCatalog();
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
        return;
      }
      const qtyBtn = e.target.closest("[data-cart-qty]");
      if (qtyBtn) {
        updateCartQty(qtyBtn.dataset.cartQty, Number(qtyBtn.dataset.delta));
        return;
      }
      const remBtn = e.target.closest("[data-cart-remove]");
      if (remBtn) {
        removeCartItem(remBtn.dataset.cartRemove);
      }
    });

    // WhatsApp Checkout Submit
    $("checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      $("checkoutError").textContent = "";
      if (state.cart.length === 0) {
        $("checkoutError").textContent = "Your cart is empty.";
        return;
      }
      const name = $("coName").value.trim();
      const phone = $("coPhone").value.trim();
      const address = $("coAddress").value.trim();
      if (!name || !phone || !address) {
        $("checkoutError").textContent = "Please complete your name, phone number, and delivery address.";
        return;
      }

      const { subtotal, delivery, total } = getTotals();
      const lines = [
        `*NEW DEMO ORDER — ${cfg.brand.name}*`,
        "--------------------------",
        ...state.cart.map(
          (i) => `• ${i.name} (Size: ${i.size}) x${i.qty} = ${money(i.price * i.qty)}`
        ),
        "--------------------------",
        `Subtotal: ${money(subtotal)}`,
        `Delivery (Demo): ${delivery === 0 ? "Free" : money(delivery)}`,
        `*Order Total: ${money(total)}*`,
        "",
        `*Customer:* ${name}`,
        `*Phone:* ${phone}`,
        `*Address:* ${address}`
      ];

      const url = `https://wa.me/${cfg.contact.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (win) {
        showToast("WhatsApp opened with your order message.");
      } else {
        $("checkoutError").textContent = "Popup blocked by browser. Please allow popups and try again.";
      }
    });

    // Newsletter demo form
    $("newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("newsletterEmail").value.trim();
      if (!email || !email.includes("@")) {
        $("newsletterFeedback").textContent = "Please enter a valid email address.";
        return;
      }
      $("newsletterFeedback").textContent = "Thank you! (Demo only — no email is stored or sent.)";
      $("newsletterForm").reset();
    });

    // Back to top
    window.addEventListener("scroll", () => {
      $("backToTopBtn").classList.toggle("show", window.scrollY > 450);
    });
    $("backToTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProductModal();
        toggleDrawer("cartDrawer", "cartBackdrop", false);
        toggleDrawer("wishlistDrawer", "wishlistBackdrop", false);
        toggleDrawer("mobileDrawer", "navBackdrop", false);
      }
    });
  }

  // Boot
  applyThemeAndBrand();
  renderCollections();
  renderHomeCarousels();
  renderCategoryBar();
  renderCatalog();
  renderReviews();
  renderRecentlyViewed();
  updateWishlistUI();
  renderCart();
  bindEvents();
})();
