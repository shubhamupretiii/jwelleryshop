/* ==========================================================================
   MAISON SOLÉA — Interactive Frontend Storefront & 3D Scroll Engine
   Pure Vanilla JS · No backend required (state persisted in localStorage)
   ========================================================================== */

(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     CURRENCY CONFIGURATION
     ------------------------------------------------------------------------ */
  const CURRENCIES = {
    USD: { symbol: "$", rate: 1, locale: "en-US" },
    EUR: { symbol: "€", rate: 0.92, locale: "de-DE" },
    GBP: { symbol: "£", rate: 0.79, locale: "en-GB" },
    INR: { symbol: "₹", rate: 84, locale: "en-IN" },
  };

  /* ------------------------------------------------------------------------
     PRODUCT CATALOG (All images point to verified workspace files in images/)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: "collar-grand-soleil",
      title: "Nanda Chandrakala Haar",
      category: "High Jewellery",
      collection: "Garhwal Bridal",
      material: "22k Yellow Gold · Lotus Domes · Diamonds",
      priceUSD: 14800,
      badge: "Royal Piece",
      image: "images/pahadi-hero-haar.jpg",
      imgClass: "",
      newest: true,
      featured: 1,
      sizes: ["38 cm", "40 cm", "Bespoke Fit"],
      metals: ["22k Antique Gold", "22k Yellow Gold"],
      description:
        "Inspired by the crescent moon above Nanda Devi, our flagship Garhwali bridal collar showcases embossed lotus domes, delicate gold ghungroo drops, and hand-set white diamonds.",
    },
    {
      id: "ring-dome-pave",
      title: "Devbhoomi Pavé Dome",
      category: "Rings",
      collection: "Himalayan Icons",
      material: "22k Yellow Gold · 3.6ct Pavé Diamonds",
      priceUSD: 5200,
      badge: "Icon",
      image: "images/collection-rings.jpg",
      imgClass: "img-macro-pave",
      newest: true,
      featured: 2,
      sizes: ["50", "52", "54", "56", "58"],
      metals: ["22k Yellow Gold", "18k Rose Gold", "Platinum"],
      description:
        "A plump, sculpted dome ring reminiscent of sunlit Himalayan snow peaks, seamlessly paved with micro-set white diamonds.",
    },
    {
      id: "ring-fluted-gold",
      title: "Nanda Dome Angoothi",
      category: "Rings",
      collection: "Himalayan Icons",
      material: "22k Yellow Gold · Emerald Diamond",
      priceUSD: 4400,
      badge: "Signature",
      image: "images/product-solitaire.jpg",
      imgClass: "",
      newest: true,
      featured: 3,
      sizes: ["48", "50", "52", "54", "56", "58"],
      metals: ["22k Yellow Gold", "22k Antique Gold"],
      description:
        "A mirror-burnished bubble gold solitaire cradling an architectural emerald-cut diamond set flush in Pahadi minimalism.",
    },
    {
      id: "necklace-emerald-luxe",
      title: "Kedara Emerald Maala",
      category: "Necklaces",
      collection: "Garhwal Heritage",
      material: "22k Gold · Emerald Diamond · Onyx",
      priceUSD: 6800,
      badge: "New",
      image: "images/collection-necklaces.jpg",
      imgClass: "",
      newest: true,
      featured: 4,
      sizes: ["42 cm", "45 cm", "50 cm"],
      metals: ["22k Yellow Gold", "18k Champagne Gold"],
      description:
        "Hand-drawn gold cable links studded with dark slate onyx beads suspending an architectural emerald-cut diamond pendant.",
    },
    {
      id: "bracelet-duo-pave",
      title: "Garhwal Satin Pahunchi",
      category: "Bracelets",
      collection: "Pahunchi House",
      material: "Brushed 22k Gold · Flush Diamonds",
      priceUSD: 3850,
      badge: "Bestseller",
      image: "images/collection-bracelets.jpg",
      imgClass: "",
      newest: false,
      featured: 5,
      sizes: ["15 cm", "16 cm", "17 cm", "18 cm"],
      metals: ["22k Satin Gold", "22k Polished Gold"],
      description:
        "A modern architectural reimagining of the heirloom Uttarakhand Pahunchi bangle — hand-satinized gold punctuated with five recessed diamonds.",
    },
    {
      id: "bracelet-noir-stripe",
      title: "Almora Noir Slate Kada",
      category: "Bracelets",
      collection: "Kumaon Noir",
      material: "22k Yellow Gold · Black Onyx Inlay",
      priceUSD: 2950,
      badge: "Icon",
      image: "images/collection-bracelets.jpg",
      imgClass: "img-macro-clasp",
      newest: true,
      featured: 6,
      sizes: ["15 cm", "16 cm", "17 cm", "18 cm"],
      metals: ["22k Yellow Gold", "22k Antique Gold"],
      description:
        "Inspired by Almora's black slate rooftops against golden pine light — a ribbon of glossy onyx inlaid flush inside mirror gold.",
    },
    {
      id: "earrings-chandelier-onyx",
      title: "Kumaoni Jhumka Drops",
      category: "Earrings",
      collection: "High Jewellery",
      material: "22k Gold · Pear Diamonds · Onyx Drops",
      priceUSD: 7400,
      badge: "High Jewellery",
      image: "images/collection-earrings.jpg",
      imgClass: "",
      newest: true,
      featured: 7,
      sizes: ["One Size (68 mm)"],
      metals: ["22k Yellow Gold", "22k Antique Gold"],
      description:
        "Articulated filigree arches inspired by Kumaoni Karnphool earrings, cascading with pear-shaped diamonds and obsidian onyx drops.",
    },
    {
      id: "watch-vendome-tank",
      title: "Mussoorie Ridge Timepiece",
      category: "Timepieces",
      collection: "Fine Horology",
      material: "18k Gold · Guilloché Dial · Alligator",
      priceUSD: 6200,
      badge: "Horology Icon",
      image: "images/collection-timepieces.jpg",
      imgClass: "img-macro-dial",
      newest: false,
      featured: 8,
      sizes: ["Small (22mm)", "Medium (26mm)", "Large (30mm)"],
      metals: ["18k Yellow Gold", "18k Rose Gold"],
      description:
        "A heritage colonial-hill dress watch uniting Roman numerals, blued-steel sword hands, guilloché cream dial, and a sapphire crown.",
    },
    {
      id: "collar-detail-arch",
      title: "Surya Aipan Brooch",
      category: "Brooches",
      collection: "High Jewellery",
      material: "22k Yellow Gold · Black Onyx · Diamonds",
      priceUSD: 4900,
      badge: "Limited",
      image: "images/product-brooch.jpg",
      imgClass: "",
      newest: true,
      featured: 9,
      sizes: ["One Size (54 mm)"],
      metals: ["22k Yellow Gold"],
      description:
        "Inspired by sacred Kumaoni Aipan mandalas — alternating spears of hand-cut black onyx and pavé diamonds radiating from a solar core.",
    },
    {
      id: "ring-noir-signet",
      title: "Tehri Onyx Signet",
      category: "Rings",
      collection: "Kumaon Noir",
      material: "22k Yellow Gold · Hand-Cut Black Onyx",
      priceUSD: 2150,
      badge: "Signature",
      image: "images/collection-rings.jpg",
      imgClass: "img-macro-onyx",
      newest: false,
      featured: 10,
      sizes: ["52", "54", "56", "58", "60", "62"],
      metals: ["22k Yellow Gold", "22k Brushed Gold"],
      description:
        "Mirror black Himalayan onyx bezel-set into heavy solid gold — understated regal heritage worn solo or stacked with wedding bands.",
    },
    {
      id: "earrings-noir-teardrop",
      title: "Nainital Nocturne Drops",
      category: "Earrings",
      collection: "Kumaon Noir",
      material: "22k Gold · Glossy Onyx Drops",
      priceUSD: 3400,
      badge: "Editorial",
      image: "images/collection-earrings.jpg",
      imgClass: "img-macro-drop",
      newest: false,
      featured: 11,
      sizes: ["One Size (44 mm)"],
      metals: ["22k Yellow Gold"],
      description:
        "Echoing still midnight water beneath Nainital hills — luminous black onyx teardrops suspended below diamond dew droplets.",
    },
    {
      id: "necklace-solaris-chain",
      title: "Bhagirathi Gold Haar",
      category: "High Jewellery",
      collection: "Garhwal Bridal",
      material: "22k Yellow Gold · Scalloped Filigree",
      priceUSD: 9800,
      badge: "Atelier Piece",
      image: "images/hero-high-jewellery.jpg",
      imgClass: "",
      newest: true,
      featured: 12,
      sizes: ["40 cm", "45 cm"],
      metals: ["22k Yellow Gold", "22k Antique Gold"],
      description:
        "Tiered waves of shimmering pavé diamonds and articulated golden arches celebrating the sweeping bends of the sacred Bhagirathi.",
    },
  ];

  const SALONS = {
    dehradun: {
      name: "Rajpur Road, Dehradun",
      address: "48 Rajpur Road, Jakhan, Dehradun 248001, Uttarakhand",
      hours: "Mon – Sun · 10:30 – 20:00 · +91 135 555 0124",
    },
    almora: {
      name: "Mall Road, Almora",
      address: "Heritage Kumaon House, Lala Bazar, Almora 263601, Uttarakhand",
      hours: "Tue – Sun · 10:30 – 19:00 · +91 596 255 0148",
    },
    shimla: {
      name: "The Ridge, Shimla",
      address: "Deodar Conservatory, Mall Road, Shimla 171001, Himachal Pradesh",
      hours: "Daily · 11:00 – 19:30 · +91 177 555 0182",
    },
    delhi: {
      name: "The Chanakya, New Delhi",
      address: "Yashwant Place, Chanakyapuri, New Delhi 110021, India",
      hours: "Daily · 11:00 – 21:00 · +91 11 5555 0199",
    },
  };

  const RADIANCE_CHAPTERS = [
    {
      num: "01",
      tag: "Garhwal Craft",
      bgWord: "Pahadi",
      headingHTML: 'Golden<br /><span class="bubble-gold">Heritage</span>',
      body:
        "Inspired by traditional Tehri Gulobands and embossed lotus domes, every Nanda silhouette is hand-sculpted by Himalayan master goldsmiths to catch mountain sunrise.",
    },
    {
      num: "02",
      tag: "Aipan & Slate",
      bgWord: "Aipan",
      headingHTML: 'Cream &amp;<br /><span class="bubble-gold">Obsidian</span>',
      body:
        "Sacred Kumaoni Aipan symmetry meets jet-black Himalayan slate onyx and warm limestone cream — a timeless balance of purity, contrast, and quiet royalty.",
    },
    {
      num: "03",
      tag: "Eternal Peak",
      bgWord: "Nanda",
      headingHTML: 'Sacred<br /><span class="bubble-gold">Radiance</span>',
      body:
        "From hand-strung gold ghungroo droplets to micro-set pavé diamonds, each creation is forged in 100% recycled solid gold to become a multi-generational heirloom.",
    },
  ];

  /* ------------------------------------------------------------------------
     STATE (Persisted in localStorage — default INR ₹ for Pahadi luxury!)
     ------------------------------------------------------------------------ */
  const state = {
    currency: localStorage.getItem("nanda_currency") || "INR",
    filter: "All",
    sort: "featured",
    wishlist: safeJSONParse(localStorage.getItem("nanda_wishlist"), []),
    bag: safeJSONParse(localStorage.getItem("nanda_bag"), []),
    giftWrap: true,
    activeChapter: 0,
  };

  function safeJSONParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    localStorage.setItem("nanda_currency", state.currency);
    localStorage.setItem("nanda_wishlist", JSON.stringify(state.wishlist));
    localStorage.setItem("nanda_bag", JSON.stringify(state.bag));
  }

  function formatPrice(usdAmount) {
    const cfg = CURRENCIES[state.currency] || CURRENCIES.USD;
    const converted = Math.round(usdAmount * cfg.rate);
    return `${cfg.symbol}${converted.toLocaleString(cfg.locale)}`;
  }

  /* ------------------------------------------------------------------------
     TOAST NOTIFICATION
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity 0.35s ease, transform 0.35s ease";
      el.style.opacity = "0";
      el.style.transform = "translateY(10px)";
      setTimeout(() => el.remove(), 360);
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     BADGE COUNTERS
     ------------------------------------------------------------------------ */
  function updateCounts() {
    const wishCount = document.getElementById("wishlistCount");
    const bagCount = document.getElementById("bagCount");
    const dockBagCount = document.getElementById("dockBagCount");
    const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
    if (wishCount) wishCount.textContent = String(state.wishlist.length);
    if (bagCount) bagCount.textContent = String(totalQty);
    if (dockBagCount) dockBagCount.textContent = String(totalQty);
  }

  /* ------------------------------------------------------------------------
     RENDER PRODUCT GRID
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    let list = [...PRODUCTS];
    if (state.filter !== "All") {
      list = list.filter((p) => p.category === state.filter);
    }
    switch (state.sort) {
      case "price-asc":
        list.sort((a, b) => a.priceUSD - b.priceUSD);
        break;
      case "price-desc":
        list.sort((a, b) => b.priceUSD - a.priceUSD);
        break;
      case "newest":
        list.sort((a, b) => Number(b.newest) - Number(a.newest) || a.featured - b.featured);
        break;
      default:
        list.sort((a, b) => a.featured - b.featured);
    }
    return list;
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    const meta = document.getElementById("resultsMeta");
    if (!grid) return;

    const limit = Number(grid.dataset.limit || 0);
    let list = getFilteredProducts();
    const totalCount = list.length;
    if (limit > 0) {
      list = list.slice(0, limit);
    }
    if (meta) {
      const label = state.filter === "All" ? "creations" : `${state.filter.toLowerCase()} creations`;
      meta.textContent = limit > 0
        ? `Showing ${list.length} featured of ${totalCount} ${label}`
        : `Showing ${list.length} ${label}`;
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <span class="bubble-mini">Nanda</span>
          <p>No creations found in this selection.</p>
          <button class="btn-pill btn-pill--obsidian" id="resetFilterEmptyBtn">View All Creations</button>
        </div>
      `;
      document.getElementById("resetFilterEmptyBtn")?.addEventListener("click", () => {
        state.filter = "All";
        document.querySelectorAll(".filter-pill").forEach((p) => {
          const active = p.dataset.filter === "All";
          p.classList.toggle("active", active);
          p.setAttribute("aria-selected", String(active));
        });
        renderProducts();
      });
      return;
    }

    const getSwatchClass = (label) => {
      if (/antique|brushed|satin/i.test(label)) return "metal-swatch--antique";
      if (/rose/i.test(label)) return "metal-swatch--rose";
      if (/platinum|white/i.test(label)) return "metal-swatch--platinum";
      return "metal-swatch--yellow";
    };

    grid.innerHTML = list
      .map((p, idx) => {
        const saved = state.wishlist.includes(p.id);
        const isHeritage = /royal|icon|limited|atelier/i.test(p.badge);
        const swatchesHTML = (p.metals || [])
          .map((m) => `<span class="metal-swatch ${getSwatchClass(m)}" title="${escapeAttr(m)}" aria-hidden="true"></span>`)
          .join("");
        return `
          <article class="product-card tilt-card is-entering ${saved ? "is-wishlisted" : ""}" style="animation-delay:${(idx * 42)}ms" data-product-id="${p.id}">
            <div class="product-card__media" data-quick-view="${p.id}">
              <img src="${p.image}" class="${p.imgClass}" alt="${p.title}" loading="lazy" />
              <span class="product-card__tag ${isHeritage ? "product-card__tag--heritage" : ""}">${p.badge}</span>
              <button
                class="product-card__wish ${saved ? "saved" : ""}"
                data-toggle-wish="${p.id}"
                aria-label="${saved ? "Remove from wishlist" : "Save to wishlist"}"
              >
                <svg viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.6">
                  <path d="M12 20.4s-7.2-4.6-9.2-8.7C1.4 8.7 3.1 5 6.8 5c2.2 0 3.7 1.3 5.2 3 1.5-1.7 3-3 5.2-3 3.7 0 5.4 3.7 4 6.7-2 4.1-9.2 8.7-9.2 8.7Z" stroke-linejoin="round" />
                </svg>
              </button>
              <div class="product-card__quick-overlay">
                <button class="btn-micro btn-micro--light" data-quick-view="${p.id}">Quick View</button>
                <button class="btn-micro" data-add-bag="${p.id}">Add to Bag</button>
              </div>
            </div>
            <div class="product-card__info">
              <span class="product-card__cat">${p.collection}</span>
              <h3 class="product-card__title" data-quick-view="${p.id}">${p.title}</h3>
              <p class="product-card__mat">${p.material}</p>
              ${swatchesHTML ? `<div class="metal-swatches" aria-label="Available finishes">${swatchesHTML}</div>` : ""}
              <p class="product-card__price">${formatPrice(p.priceUSD)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    bindTiltCards(grid.querySelectorAll(".tilt-card"));
  }

  /* ------------------------------------------------------------------------
     WISHLIST & BAG ACTIONS
     ------------------------------------------------------------------------ */
  function toggleWishlist(id) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const idx = state.wishlist.indexOf(id);
    if (idx === -1) {
      state.wishlist.push(id);
      showToast(`Saved "${product.title}" to Wishlist`);
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed from Wishlist`);
    }
    saveState();
    updateCounts();
    renderProducts();
    renderWishlistDrawer();
  }

  function addToBag(id, options = {}) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const metal = options.metal || product.metals[0];
    const size = options.size || product.sizes[0];
    const engraving = (options.engraving || "").trim();
    const key = `${id}|${metal}|${size}|${engraving}`;

    const existing = state.bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ key, id, metal, size, engraving, qty: 1 });
    }
    saveState();
    updateCounts();
    renderBagDrawer();
    showToast(`Added "${product.title}" to Shopping Bag`);
  }

  function renderWishlistDrawer() {
    const body = document.getElementById("wishlistBody");
    if (!body) return;
    if (!state.wishlist.length) {
      body.innerHTML = `
        <div class="empty-state">
          <span class="bubble-mini">Nanda</span>
          <p>Your wishlist is quietly awaiting its first heirloom.</p>
          <button class="btn-pill btn-pill--obsidian" data-close-drawer="wishlistDrawer">Explore Boutique</button>
        </div>
      `;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return "";
        return `
          <div class="drawer-item">
            <img src="${p.image}" class="${p.imgClass}" alt="${p.title}" />
            <div class="drawer-item__meta">
              <strong>${p.title}</strong>
              <span class="drawer-item__sub">${p.material}</span>
              <span class="drawer-item__sub"><strong>${formatPrice(p.priceUSD)}</strong></span>
              <div class="drawer-item__row">
                <button class="link-underline" data-move-to-bag="${p.id}">Move to Bag</button>
                <button class="remove-link" data-toggle-wish="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderBagDrawer() {
    const body = document.getElementById("bagBody");
    const foot = document.getElementById("bagFoot");
    if (!body || !foot) return;

    if (!state.bag.length) {
      body.innerHTML = `
        <div class="empty-state">
          <span class="bubble-mini">Nanda</span>
          <p>Your shopping bag is currently empty.</p>
          <button class="btn-pill btn-pill--obsidian" data-close-drawer="bagDrawer">Discover Creations</button>
        </div>
      `;
      foot.innerHTML = "";
      return;
    }

    let subtotalUSD = 0;
    body.innerHTML = state.bag
      .map((item) => {
        const p = PRODUCTS.find((x) => x.id === item.id);
        if (!p) return "";
        subtotalUSD += p.priceUSD * item.qty;
        return `
          <div class="drawer-item">
            <img src="${p.image}" class="${p.imgClass}" alt="${p.title}" />
            <div class="drawer-item__meta">
              <strong>${p.title}</strong>
              <span class="drawer-item__sub">${item.metal} · Size ${item.size}</span>
              ${item.engraving ? `<span class="drawer-item__sub">Engraving: “${escapeHTML(item.engraving)}”</span>` : ""}
              <span class="drawer-item__sub"><strong>${formatPrice(p.priceUSD * item.qty)}</strong></span>
              <div class="drawer-item__row">
                <div class="qty-ctrl">
                  <button data-bag-dec="${escapeAttr(item.key)}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button data-bag-inc="${escapeAttr(item.key)}" aria-label="Increase quantity">+</button>
                </div>
                <button class="remove-link" data-bag-remove="${escapeAttr(item.key)}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    foot.innerHTML = `
      <label class="gift-toggle">
        <input type="checkbox" id="giftWrapToggle" ${state.giftWrap ? "checked" : ""} />
        <span>Complimentary Obsidian &amp; Gold Ribbon Gift Box</span>
      </label>
      <div class="summary-row">
        <span>Insured White-Glove Delivery</span>
        <span>Complimentary</span>
      </div>
      <div class="summary-row summary-row--total">
        <span>Subtotal</span>
        <span>${formatPrice(subtotalUSD)}</span>
      </div>
      <button class="btn-pill btn-pill--obsidian btn-block" id="checkoutDemoBtn">
        Proceed to Checkout (Demo)
      </button>
      <p class="demo-inline-note">Frontend showcase — no payment will be charged.</p>
    `;

    const giftToggle = document.getElementById("giftWrapToggle");
    if (giftToggle) {
      giftToggle.addEventListener("change", (e) => {
        state.giftWrap = e.target.checked;
      });
    }

    const checkoutBtn = document.getElementById("checkoutDemoBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        const orderRef = `ND-${Math.floor(100000 + Math.random() * 900000)}`;
        state.bag = [];
        saveState();
        updateCounts();
        body.innerHTML = `
          <div class="empty-state">
            <span class="confirm-code">${orderRef}</span>
            <h3 class="bubble-card-title">Order Reserved</h3>
            <p>Thank you for previewing Nanda Himalayan Haute Joaillerie. This is a frontend-only demonstration — no payment was charged.</p>
            <button class="btn-pill btn-pill--obsidian" data-close-drawer="bagDrawer">Continue Exploring</button>
          </div>
        `;
        foot.innerHTML = "";
        showToast(`Demo reservation ${orderRef} confirmed`);
      });
    }
  }

  /* ------------------------------------------------------------------------
     QUICK VIEW MODAL
     ------------------------------------------------------------------------ */
  function openQuickView(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    const content = document.getElementById("quickViewContent");
    if (!p || !content) return;

    let selectedMetal = p.metals[0];
    let selectedSize = p.sizes[0];

    content.innerHTML = `
      <button class="close-btn modal-close-abs" data-close-overlay="quickViewOverlay" aria-label="Close quick view">&times;</button>
      <div class="qv-grid">
        <div class="qv-media">
          <img src="${p.image}" class="${p.imgClass}" alt="${p.title}" />
        </div>
        <div class="qv-body">
          <p class="eyebrow">${p.collection} · ${p.category}</p>
          <h3 class="qv-title">${p.title}</h3>
          <p class="qv-price">${formatPrice(p.priceUSD)}</p>
          <p class="qv-desc">${p.description}</p>

          <div class="qv-options">
            <div>
              <span class="opt-label">Metal Finish</span>
              <div class="opt-row" id="qvMetals">
                ${p.metals
                  .map(
                    (m, i) =>
                      `<button type="button" class="opt-chip ${i === 0 ? "active" : ""}" data-metal="${m}">${m}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div>
              <span class="opt-label">Size / Fit</span>
              <div class="opt-row" id="qvSizes">
                ${p.sizes
                  .map(
                    (s, i) =>
                      `<button type="button" class="opt-chip ${i === 0 ? "active" : ""}" data-size="${s}">${s}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div>
              <label for="qvEngraving" class="opt-label">Complimentary Engraving (Optional)</label>
              <input type="text" id="qvEngraving" class="qv-input" maxlength="20" placeholder="Initials or date (max 20 chars)" />
            </div>
          </div>

          <div class="qv-actions">
            <button class="btn-pill btn-pill--obsidian btn-block" id="qvAddBagBtn">
              Add to Shopping Bag — ${formatPrice(p.priceUSD)}
            </button>
            <button class="btn-pill btn-pill--gold-outline btn-block" id="qvViewingBtn">
              Book Private Salon Viewing
            </button>
          </div>
        </div>
      </div>
    `;

    content.querySelectorAll("[data-metal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedMetal = btn.dataset.metal;
        content.querySelectorAll("[data-metal]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    content.querySelectorAll("[data-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.size;
        content.querySelectorAll("[data-size]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.getElementById("qvAddBagBtn")?.addEventListener("click", () => {
      const engraving = document.getElementById("qvEngraving")?.value || "";
      addToBag(p.id, { metal: selectedMetal, size: selectedSize, engraving });
      closeOverlay("quickViewOverlay");
      openDrawer("bagDrawer");
    });

    document.getElementById("qvViewingBtn")?.addEventListener("click", () => {
      closeOverlay("quickViewOverlay");
      const note = document.getElementById("apptNote");
      if (note) note.value = p.title;
      openOverlay("appointmentOverlay");
    });

    openOverlay("quickViewOverlay");
  }

  /* ------------------------------------------------------------------------
     SEARCH OVERLAY
     ------------------------------------------------------------------------ */
  function renderSearchResults(query = "") {
    const container = document.getElementById("searchResults");
    if (!container) return;

    // Inject Kumaoni quick-search chips once inside search modal (shared across all 5 pages!)
    const modal = container.closest(".search-modal");
    if (modal && !modal.querySelector(".search-chips")) {
      const chipsWrap = document.createElement("div");
      chipsWrap.className = "search-chips";
      ["Guloband", "Pahunchi", "Jhumka", "Aipan", "Onyx", "Angoothi"].forEach((term) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-chip";
        btn.textContent = term;
        btn.addEventListener("click", () => {
          const inp = document.getElementById("searchInput");
          if (inp) {
            inp.value = term;
            inp.focus();
          }
          renderSearchResults(term);
        });
        chipsWrap.appendChild(btn);
      });
      container.parentNode.insertBefore(chipsWrap, container);
    }

    const q = query.trim().toLowerCase();
    const hits = q
      ? PRODUCTS.filter((p) =>
          `${p.title} ${p.category} ${p.collection} ${p.material}`.toLowerCase().includes(q)
        )
      : PRODUCTS.slice(0, 6);

    if (!hits.length) {
      container.innerHTML = `<div class="empty-state"><p>No creations matched “${escapeHTML(query)}”.</p></div>`;
      return;
    }

    container.innerHTML = hits
      .map(
        (p) => `
          <div class="search-hit" data-search-pick="${p.id}">
            <img src="${p.image}" class="${p.imgClass}" alt="${p.title}" />
            <div>
              <strong>${p.title}</strong>
              <span>${p.collection} · ${p.material}</span>
            </div>
            <strong>${formatPrice(p.priceUSD)}</strong>
          </div>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     OVERLAY / DRAWER HELPERS
     ------------------------------------------------------------------------ */
  function openOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".overlay.open, .drawer.open, .mobile-nav.open")) {
      document.body.classList.remove("no-scroll");
    }
  }

  function openDrawer(id) {
    if (id === "wishlistDrawer") renderWishlistDrawer();
    if (id === "bagDrawer") renderBagDrawer();
    openOverlay(id);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHTML(str).replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     3D MOUSE-TILT CARDS (Yields cleanly to scroll-driven 3D wave when idle)
     ------------------------------------------------------------------------ */
  function bindTiltCards(nodes) {
    if (REDUCED_MOTION) return;
    nodes.forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("pointermove", (e) => {
        card.dataset.hovering = "1";
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 11;
        const ry = (px - 0.5) * 13;
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -8px, 18px)`;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        delete card.dataset.hovering;
      });
    });
  }

  /* ------------------------------------------------------------------------
     SILKY LERP / INERTIA 3D SCROLL CHOREOGRAPHY ENGINE
     Smoothly interpolates even tiny micro-scrolls with velocity-based depth
     ------------------------------------------------------------------------ */
  function initScrollEngine() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgressBar");
    const heroArch = document.getElementById("heroArch");
    const heroImg = document.querySelector(".hero__img");
    const heroCopy = document.getElementById("heroCopy");
    const heroPlaque = document.getElementById("heroPlaque");
    const heroWords = document.querySelectorAll(".hero__word");
    const marqueeInner = document.querySelector(".marquee-band__inner");
    const marqueeBand = document.querySelector(".marquee-band");
    const collectionsGrid = document.getElementById("collectionsGrid");
    const radianceTrack = document.getElementById("radiance");
    const bgWord = document.getElementById("radianceBgWord");
    const bgWordText = document.getElementById("radianceWordText");
    const plate1 = document.getElementById("orbitPlate1");
    const plate2 = document.getElementById("orbitPlate2");
    const plate3 = document.getElementById("orbitPlate3");
    const chapterNum = document.getElementById("radianceChapterNum");
    const chapterTag = document.getElementById("radianceChapterTag");
    const rHeading = document.getElementById("radianceHeading");
    const rBody = document.getElementById("radianceBody");
    const rFill = document.getElementById("radianceProgressFill");
    const rDots = document.querySelectorAll(".r-dot");
    const scrollBubbles = document.querySelectorAll("[data-scroll-bubble]");
    const timelineCards = document.querySelectorAll(".timeline-card");
    const atelierFrame = document.querySelector(".atelier-frame");
    const atelierImg = document.querySelector(".atelier-frame img");
    const atelierStamp = document.querySelector(".atelier-stamp");
    const salonShowcase = document.querySelector(".salon-showcase");
    const salonImg = document.querySelector(".salon-visual img");
    const footerWordmark = document.querySelector(".footer-wordmark span");
    const sectionHeads = document.querySelectorAll(".section-head");
    const newsletterSection = document.querySelector(".newsletter");
    const statItems = document.querySelectorAll(".stat-item");
    const salonVisual = document.querySelector(".salon-visual");
    const goldContainer = document.getElementById("goldParticles");

    // Ambient floating 3D gold dust particles
    const sparkles = [];
    if (goldContainer && !REDUCED_MOTION) {
      const count = window.innerWidth <= 680 ? 9 : 16;
      goldContainer.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("span");
        dot.className = "gold-spark";
        const size = 3 + ((i * 7) % 6);
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${(i * 61.8) % 96}%`;
        dot.style.top = `${(i * 37.3) % 96}%`;
        goldContainer.appendChild(dot);
        sparkles.push({ el: dot, depth: 0.2 + (i % 5) * 0.16, drift: (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 6) });
      }
    }

    // Smoothed lerp state (updates even on 1px scroll nudges, delta-time normalized)
    let targetY = window.scrollY;
    let smoothY = window.scrollY;
    let prevSmoothY = window.scrollY;
    let smoothVel = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let lastFrameTime = performance.now();
    let rafId = null;

    // Cached layout metrics (refreshed on load/resize, never forced per-frame!)
    const heroSection = document.getElementById("hero");
    const collectionsTrack = document.getElementById("collections");
    const collectionsProgressFill = document.getElementById("collectionsProgressFill");
    let cachedDocH = 1;
    let cachedHeroTop = 0;
    let cachedRadTop = 0;
    let cachedRadTotal = 1;
    let cachedColTop = 0;
    let cachedColTotal = 1;
    let smoothColSec = 0;
    let targetColSec = 0;

    function measureLayout() {
      const vh = window.innerHeight;
      cachedDocH = Math.max(1, document.documentElement.scrollHeight - vh);
      if (heroSection) {
        cachedHeroTop = heroSection.getBoundingClientRect().top + window.scrollY;
      }
      if (radianceTrack) {
        const rr = radianceTrack.getBoundingClientRect();
        cachedRadTop = rr.top + window.scrollY;
        cachedRadTotal = Math.max(1, radianceTrack.offsetHeight - vh);
      }
      if (collectionsTrack && collectionsTrack.classList.contains("collections-track")) {
        const cr = collectionsTrack.getBoundingClientRect();
        cachedColTop = cr.top + window.scrollY;
        cachedColTotal = Math.max(1, collectionsTrack.offsetHeight - vh);
      }
    }
    measureLayout();

    // Magnetic 1-chapter-at-a-time stepper state for #radiance (01 -> 02 -> 03)
    const CHAPTER_STOPS = [0, 0.5, 1];
    let desiredChapter = 0;
    let smoothChapterP = 0;
    let lastRawRadiance = -1;
    let lastStepAt = 0;

    // Helpers (frame-rate independent silky damping!)
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const damp = (current, target, baseEase, dt) => {
      const factor = 1 - Math.pow(1 - baseEase, clamp(dt / 16.667, 0.25, 3));
      return current + (target - current) * factor;
    };
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
    // Desktop: finishes by ~48% entry.
    // Small screens (<=768px): triggers as the element enters the CENTER zone of the screen
    // and smoothly hits 100% completion RIGHT AT the screen center!
    const halfComplete = (rect, vh, finishFrac = 0.48) => {
      if (window.innerWidth <= 768) {
        const elCenter = rect.top + Math.min(rect.height, vh * 0.6) * 0.5;
        const startY = vh * 0.90;
        const endY = vh * 0.50;
        const raw = (startY - elCenter) / Math.max(1, startY - endY);
        return easeOutCubic(clamp(raw, 0, 1));
      }
      const raw = (vh - rect.top) / Math.max(1, vh * finishFrac);
      return easeOutCubic(clamp(raw, 0, 1));
    };
    const normCenter = (el, vh) => {
      const r = el.getBoundingClientRect();
      return (r.top + r.height * 0.5 - vh * 0.5) / vh;
    };

    function applyChapter(index) {
      if (state.activeChapter === index) return;
      state.activeChapter = index;
      const ch = RADIANCE_CHAPTERS[index];
      if (!ch) return;
      if (chapterNum) chapterNum.textContent = ch.num;
      if (chapterTag) chapterTag.textContent = ch.tag;
      if (bgWordText) bgWordText.textContent = ch.bgWord;
      if (rHeading) rHeading.innerHTML = ch.headingHTML;
      if (rBody) rBody.textContent = ch.body;
      rDots.forEach((d, idx) => d.classList.toggle("active", idx === index));
    }

    function renderFrame(now = performance.now()) {
      const dt = clamp(now - lastFrameTime, 4, 48);
      lastFrameTime = now;

      targetY = window.scrollY;
      // Slow, silky, weighted Cartier-style inertia damping (equal smoothness on 60Hz/120Hz/144Hz!)
      smoothY = damp(smoothY, targetY, 0.046, dt);
      const rawVel = (smoothY - prevSmoothY) / (dt / 16.667);
      smoothVel = damp(smoothVel, rawVel, 0.09, dt);
      prevSmoothY = smoothY;

      mouseX = damp(mouseX, targetMouseX, 0.048, dt);
      mouseY = damp(mouseY, targetMouseY, 0.048, dt);

      // Gentle velocity tilt factor for subtle inertial 3D pitch
      const velTilt = clamp(smoothVel * 0.18, -6.5, 6.5);
      const sy = smoothY;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const pct = clamp((sy / cachedDocH) * 100, 0, 100);

      if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
      if (header) header.classList.toggle("scrolled", sy > 28);
      const btt = document.getElementById("backToTopBtn");
      if (btt) btt.classList.toggle("visible", sy > Math.max(420, vh * 0.8));

      if (!REDUCED_MOTION) {
        /* 0. Ambient 3D Floating Gold Sparkle Particles */
        sparkles.forEach((s, idx) => {
          const yShift = -((sy * s.depth * 0.18 + idx * 31) % vh);
          const xShift = Math.sin(sy * 0.002 + idx) * s.drift;
          s.el.style.transform = `translate3d(${xShift.toFixed(1)}px, ${yShift.toFixed(1)}px, 0) scale(${(0.85 + Math.abs(Math.sin(sy * 0.003 + idx)) * 0.55).toFixed(2)})`;
          s.el.style.opacity = `${(0.28 + Math.abs(Math.sin(sy * 0.004 + idx * 1.4)) * 0.42).toFixed(2)}`;
        });

        /* 0b. Scroll-drawn gold hairlines (100% drawn by half-scroll!) */
        sectionHeads.forEach((head) => {
          const r = head.getBoundingClientRect();
          if (r.top < vh * 1.1 && r.bottom > -120) {
            const c = halfComplete(r, vh, 0.44);
            head.style.setProperty("--line-scale", c.toFixed(3));
          }
        });

        if (newsletterSection) {
          const r = newsletterSection.getBoundingClientRect();
          if (r.top < vh * 1.1 && r.bottom > -80) {
            newsletterSection.style.setProperty("--news-line", halfComplete(r, vh, 0.42).toFixed(3));
          }
        }

        /* 1. Hero 3D Parallax, Inner Zoom & Mouse Depth (relative to #hero top so Portal works cleanly!) */
        if (heroSection) {
          const heroRel = sy - cachedHeroTop;
          if (heroRel > -vh * 1.1 && heroRel < vh * 1.5) {
            const hp = clamp(heroRel / vh, -0.35, 1.15);
            const hShift = clamp(heroRel, -vh * 0.25, vh * 1.2);
            if (heroCopy) {
              heroCopy.style.transform = `perspective(1200px) translate3d(0, ${(hShift * 0.1).toFixed(2)}px, ${(-Math.max(0, hp) * 24).toFixed(1)}px) rotateX(${(hp * 9 + velTilt * 0.35).toFixed(2)}deg)`;
            }
            if (heroArch) {
              heroArch.style.transform = `perspective(1300px) translate3d(0, ${(-hShift * 0.055).toFixed(2)}px, ${(-Math.max(0, hp) * 34).toFixed(1)}px) rotateY(${(-hp * 10 + mouseX * 6).toFixed(2)}deg) rotateX(${(hp * 5 - mouseY * 5).toFixed(2)}deg) scale(${(1 - Math.max(0, hp) * 0.04).toFixed(4)})`;
            }
            if (heroImg) {
              heroImg.style.transform = `scale(${(1.06 + Math.max(0, hp) * 0.08).toFixed(4)}) translate3d(0, ${(hShift * 0.025).toFixed(1)}px, 0)`;
            }
            if (heroPlaque) {
              heroPlaque.style.transform = `translate3d(${(-Math.max(0, hp) * 18 + mouseX * 14).toFixed(1)}px, ${(-hShift * 0.12 + mouseY * 10).toFixed(1)}px, 48px) rotateZ(${(-Math.max(0, hp) * 2.5).toFixed(2)}deg) rotateX(${(-velTilt * 0.4).toFixed(2)}deg)`;
            }
            heroWords.forEach((word) => {
              const d = Number(word.dataset.depth || 1);
              word.style.transform = `perspective(1000px) translate3d(${(mouseX * 16 * d).toFixed(1)}px, ${(mouseY * 10 * d - Math.max(0, hp) * 14 * d).toFixed(1)}px, ${(12 * d).toFixed(1)}px) rotateY(${(mouseX * 11 * d).toFixed(2)}deg) rotateX(${(-mouseY * 8 * d + Math.max(0, hp) * 5 * d).toFixed(2)}deg)`;
            });
          }
        }

        /* 2. Tilted Gold Marquee — Scroll-Velocity 3D Pitch & Horizontal Drift */
        if (marqueeBand) {
          const r = marqueeBand.getBoundingClientRect();
          if (r.top < vh * 1.2 && r.bottom > -vh * 0.2) {
            const n = clamp((r.top - vh * 0.5) / vh, -1, 1);
            marqueeBand.style.transform = `perspective(1100px) rotate(${(-1.2 - n * 0.6).toFixed(2)}deg) rotateX(${(velTilt * 0.7).toFixed(2)}deg) scale(1.03)`;
            if (marqueeInner) {
              marqueeInner.style.transform = `translate3d(${(-n * 54).toFixed(1)}px, 0, 0)`;
            }
          }
        }

        /* 3. Iconic Collections — PINNED Sticky Center-Out Royal Deck Unfold
           Center card (Pahunchi) is ALWAYS visible on entry (no blank white gap!).
           While pinned: Center rises -> 1 (left) -> 3 (right) -> 0 (far left) ->
           4 (far right) -> brief admire pause -> THEN page scrolls onward! */
        if (collectionsGrid && collectionsTrack) {
          const colCards = collectionsGrid.querySelectorAll(".col-card");

          if (vw > 768) {
            const rawCol = clamp((sy - cachedColTop) / cachedColTotal, 0, 1);
            // Complete unfold by 0.85 so 0.85 -> 1.0 gives a graceful admire hold before unpinning
            targetColSec = clamp(rawCol / 0.85, 0, 1);
            smoothColSec = damp(smoothColSec, targetColSec, 0.06, dt);
            if (Math.abs(targetColSec - smoothColSec) < 0.001) smoothColSec = targetColSec;
            const rawSec = smoothColSec;

            if (collectionsProgressFill) {
              collectionsProgressFill.style.width = `${(rawSec * 100).toFixed(2)}%`;
            }

            // Exact unfold order & origin offsets for desktop center-out royal deck
            const desktopOrder = {
              2: { delay: 0.0, dur: 0.22, fromX: 0, fromY: 24, fromRy: 0, zi: 5, baseOp: 0.92 },
              1: { delay: 0.14, dur: 0.26, fromX: 110, fromY: 14, fromRy: 16, zi: 3, baseOp: 0 },
              3: { delay: 0.30, dur: 0.26, fromX: -110, fromY: 14, fromRy: -16, zi: 3, baseOp: 0 },
              0: { delay: 0.46, dur: 0.26, fromX: 185, fromY: 10, fromRy: 22, zi: 1, baseOp: 0 },
              4: { delay: 0.62, dur: 0.28, fromX: -185, fromY: 10, fromRy: -22, zi: 1, baseOp: 0 },
            };

            colCards.forEach((card, i) => {
              if (card.dataset.hovering) return;
              const cfg = desktopOrder[i] || desktopOrder[2];
              const spreadScale = vw > 1180 ? 1 : 0.48;
              const cardT = clamp((rawSec - cfg.delay) / cfg.dur, 0, 1);
              const eased = easeOutQuart(cardT);
              const inv = 1 - eased;

              const tx = inv * cfg.fromX * spreadScale;
              const ty = inv * cfg.fromY;
              const ry = inv * cfg.fromRy;
              const rx = inv * 10 + velTilt * 0.14;
              const sc = (i === 2 ? 0.92 : 0.88) + eased * (i === 2 ? 0.08 : 0.12);
              const op = cfg.baseOp + (1 - cfg.baseOp) * eased;

              card.style.zIndex = eased < 0.99 ? String(cfg.zi) : "";
              card.style.opacity = clamp(op, 0, 1).toFixed(3);
              card.style.transform = `perspective(1200px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
            });
          } else {
            // Mobile: keep all 5 cards crisp, unclipped, and ready for silky horizontal touch swipe!
            targetColSec = 1;
            smoothColSec = 1;
            colCards.forEach((card) => {
              card.style.zIndex = "";
              card.style.opacity = "1";
              card.style.transform = "";
            });
          }
        }

        /* 4. Sticky 3D Orbital Stage ("Anatomy of Radiance")
           Magnetic 1-chapter-at-a-time glide:
           - Small scroll advances EXACTLY ONE chapter (01 -> 02, then 02 -> 03).
           - Always smoothly completes to exact 0.0 / 0.5 / 1.0 (never stops halfway!). */
        if (radianceTrack && plate1 && plate2 && plate3) {
          const rect = radianceTrack.getBoundingClientRect();
          const rawProgress = clamp((sy - cachedRadTop) / cachedRadTotal, 0, 1);

          // Hysteresis-based magnetic zones (feels effortless both up & down, never jitters or skips!)
          const zoneIdx = rawProgress < 0.28 ? 0 : rawProgress < 0.68 ? 1 : 2;

          if (lastRawRadiance < 0) {
            // First load: snap directly to current zone
            desiredChapter = zoneIdx;
            smoothChapterP = CHAPTER_STOPS[zoneIdx];
          } else if (rect.top <= 4 && rect.bottom >= vh - 4) {
            // Inside sticky stage: advance/retreat smoothly ONE chapter at a time
            const delta = rawProgress - lastRawRadiance;
            const wantsNext =
              delta > 0.0015 &&
              ((desiredChapter === 0 && rawProgress >= 0.16) ||
                (desiredChapter === 1 && rawProgress >= 0.56));
            const wantsPrev =
              delta < -0.0015 &&
              ((desiredChapter === 2 && rawProgress <= 0.48) ||
                (desiredChapter === 1 && rawProgress <= 0.10));

            if (wantsNext && now - lastStepAt > 480) {
              desiredChapter = Math.min(2, desiredChapter + 1);
              lastStepAt = now;
            } else if (wantsPrev && now - lastStepAt > 480) {
              desiredChapter = Math.max(0, desiredChapter - 1);
              lastStepAt = now;
            }
          } else {
            // Outside sticky stage: sync cleanly to top (01) or bottom (03)
            desiredChapter = rawProgress >= 0.85 ? 2 : rawProgress <= 0.15 ? 0 : zoneIdx;
          }
          lastRawRadiance = rawProgress;

          // Dreamy, slow, hypnotic 3D glide to the exact snapped chapter stop (0.0 / 0.5 / 1.0)
          const targetP = CHAPTER_STOPS[desiredChapter];
          smoothChapterP = damp(smoothChapterP, targetP, 0.036, dt);
          if (Math.abs(targetP - smoothChapterP) < 0.001) {
            smoothChapterP = targetP;
          }
          const progress = smoothChapterP;

          if (rFill) rFill.style.width = `${(16 + progress * 84).toFixed(2)}%`;

          // Swap chapter text smoothly as orbital animation crosses mid-transition
          const chIdx = progress < 0.28 ? 0 : progress < 0.72 ? 1 : 2;
          applyChapter(chIdx);

          if (bgWord) {
            const tx = (0.5 - progress) * 280;
            const sc = 0.9 + Math.sin(progress * Math.PI) * 0.22;
            bgWord.style.transform = `translate3d(${tx.toFixed(1)}px, 0, -140px) scale(${sc.toFixed(3)}) rotateX(${((progress - 0.5) * 20 + velTilt * 0.5).toFixed(2)}deg)`;
          }

          const isPhone = vw <= 540;
          const isCompact = vw <= 960;
          const spreadX = isPhone ? 104 : isCompact ? 138 : 195;
          const spreadY = isPhone ? 10 : isCompact ? 14 : 18;
          const cx = isPhone ? -84 : isCompact ? -105 : -160;
          const cy = isPhone ? -112 : isCompact ? -140 : -213;

          // Three symmetric, collision-free 3D carousel slots (center hero, right wing, left wing)
          const SLOTS = {
            front: { x: 0, y: 0, z: 70, ry: 0, rz: 0, sc: 1.04, op: 1.0, zi: 5 },
            right: { x: spreadX, y: spreadY, z: -60, ry: -18, rz: 5, sc: 0.78, op: 0.66, zi: 2 },
            left: { x: -spreadX, y: spreadY, z: -70, ry: 18, rz: -5, sc: 0.76, op: 0.62, zi: 1 },
          };

          // Exact pose for each chapter so NEVER do two cards overlap at 01, 02, or 03!
          const CHAPTER_POSES = [
            [SLOTS.front, SLOTS.right, SLOTS.left],  // 01: Plate I front
            [SLOTS.left, SLOTS.front, SLOTS.right],  // 02: Plate II front
            [SLOTS.right, SLOTS.left, SLOTS.front],  // 03: Plate III front
          ];

          // Smoothly interpolate between consecutive chapter poses
          const seg = progress <= 0.5 ? 0 : 1;
          const segT = seg === 0 ? progress * 2 : (progress - 0.5) * 2;
          const fromPose = CHAPTER_POSES[seg];
          const toPose = CHAPTER_POSES[seg + 1];

          const plates = [plate1, plate2, plate3];
          plates.forEach((plate, i) => {
            const a = fromPose[i];
            const b = toPose[i];
            const px = lerp(a.x, b.x, segT) + cx;
            const py = lerp(a.y, b.y, segT) + cy;
            const pz = lerp(a.z, b.z, segT);
            const ry = lerp(a.ry, b.ry, segT);
            const rz = lerp(a.rz, b.rz, segT);
            const sc = lerp(a.sc, b.sc, segT);
            const op = lerp(a.op, b.op, segT);
            const rx = velTilt * 0.35;
            plate.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, ${pz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
            plate.style.opacity = op.toFixed(3);
            plate.style.zIndex = String(i === chIdx ? 5 : pz > -65 ? 2 : 1);
          });
        }

        /* 5. Boutique Product Cards — Half-Scroll 3D Flip-In + Live Wave */
        document.querySelectorAll(".product-card").forEach((card, i) => {
          if (card.dataset.hovering) return;
          const r = card.getBoundingClientRect();
          if (r.top < vh * 1.15 && r.bottom > -80) {
            const enter = halfComplete(r, vh, 0.42 + (i % 3) * 0.05);
            const inv = 1 - enter;
            const n = clamp((r.top + r.height * 0.5 - vh * 0.5) / vh, -0.7, 0.7);
            card.style.opacity = (0.35 + enter * 0.65).toFixed(3);
            if (vw > 680) {
              const colMod = (i % 4) - 1.5;
              const ty = inv * 44 + n * (8 + Math.abs(colMod) * 5);
              const rx = inv * 20 + n * 5 + velTilt * 0.25;
              const ry = inv * (colMod * 8);
              const sc = 0.92 + enter * 0.08;
              card.style.transform = `perspective(1150px) translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
            } else {
              const side = i % 2 === 0 ? -1 : 1;
              const rx = inv * 16 + n * 4 + velTilt * 0.2;
              const ry = side * (inv * 8 + Math.abs(n) * 3);
              const sc = 0.94 + enter * 0.06;
              card.style.transform = `perspective(900px) translate3d(0, ${(inv * 28 + n * 5).toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
            }
          }
        });

        /* 6. Dynamic 3D Tilt on Bubble Section Titles (Settles upright by half-scroll!) */
        scrollBubbles.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < vh * 1.1 && r.bottom > -80) {
            const enter = halfComplete(r, vh, 0.45);
            const inv = 1 - enter;
            el.style.transform = `perspective(950px) rotateX(${(inv * 34 + velTilt * 0.45).toFixed(2)}deg) translate3d(0, ${(inv * 28).toFixed(1)}px, ${(enter * 20).toFixed(1)}px) scale(${(0.92 + enter * 0.08).toFixed(3)})`;
          }
        });

        /* 7. Atelier Pure-GPU 3D Reveal, Counter-Parallax & Spinning 1924 Seal (zero clip-path jank!) */
        if (atelierFrame) {
          const r = atelierFrame.getBoundingClientRect();
          if (r.top < vh * 1.1 && r.bottom > -80) {
            const enter = halfComplete(r, vh, 0.46);
            const inv = 1 - enter;
            const n = clamp(normCenter(atelierFrame, vh), -0.8, 0.8);
            atelierFrame.style.opacity = (0.35 + enter * 0.65).toFixed(3);
            atelierFrame.style.transform = `perspective(1300px) rotateY(${(inv * -16 - n * 6).toFixed(2)}deg) rotateX(${(inv * 9 + n * 4).toFixed(2)}deg) translate3d(0, ${(inv * 28 - n * 14).toFixed(1)}px, 0) scale(${(0.92 + enter * 0.08).toFixed(3)})`;
            if (atelierImg) {
              atelierImg.style.transform = `scale(${(1.18 - enter * 0.1 + Math.abs(n) * 0.04).toFixed(3)}) translate3d(0, ${(n * 18).toFixed(1)}px, 0)`;
            }
            if (atelierStamp) {
              atelierStamp.style.transform = `translate3d(0, ${(inv * 42 - n * 30).toFixed(1)}px, 40px) rotate(${(inv * -72 + n * 24).toFixed(1)}deg) scale(${(0.78 + enter * 0.22).toFixed(3)})`;
            }
          }
        }

        /* 7b. Atelier Stat Cards — Staggered Half-Scroll 3D Flip-Up */
        statItems.forEach((item, i) => {
          const r = item.getBoundingClientRect();
          if (r.top < vh * 1.1 && r.bottom > -60) {
            const enter = halfComplete(r, vh, 0.42 + i * 0.055);
            const inv = 1 - enter;
            item.style.opacity = enter.toFixed(3);
            item.style.transform = `perspective(900px) translate3d(0, ${(inv * 34).toFixed(1)}px, 0) rotateX(${(inv * 26).toFixed(2)}deg) scale(${(0.92 + enter * 0.08).toFixed(3)})`;
          }
        });

        /* 8. 3D Stacked Heritage Timeline Cards — Early Complete to Crisp Flat */
        timelineCards.forEach((card, i) => {
          const r = card.getBoundingClientRect();
          if (r.top < vh * 1.1 && r.bottom > -80) {
            const enter = halfComplete(r, vh, 0.46);
            const inv = 1 - enter;
            const side = vw > 680 ? (i % 2 === 0 ? -1 : 1) : 0;
            const tilt = inv * 24 + velTilt * 0.3;
            card.style.opacity = (0.3 + enter * 0.7).toFixed(3);
            card.style.transform = `perspective(1200px) rotateX(${tilt.toFixed(2)}deg) translate3d(${(inv * 44 * side).toFixed(1)}px, ${(inv * 32).toFixed(1)}px, ${(enter * 16).toFixed(1)}px) scale(${(0.92 + enter * 0.08).toFixed(3)})`;
          }
        });

        /* 9. Flagship Salon Pure-GPU Architectural Unfold (zero clip-path jank!) */
        if (salonShowcase) {
          const r = salonShowcase.getBoundingClientRect();
          if (r.top < vh * 1.1 && r.bottom > -80) {
            const enter = halfComplete(r, vh, 0.48);
            const inv = 1 - enter;
            const n = clamp(normCenter(salonShowcase, vh), -0.7, 0.7);
            salonShowcase.style.opacity = (0.35 + enter * 0.65).toFixed(3);
            salonShowcase.style.transform = `perspective(1400px) rotateX(${(inv * 10 + n * 3).toFixed(2)}deg) translate3d(0, ${(inv * 32 - n * 8).toFixed(1)}px, 0) scale(${(0.95 + enter * 0.05).toFixed(3)})`;
            if (salonImg) {
              salonImg.style.transform = `scale(${(1.16 - enter * 0.09 + Math.abs(n) * 0.03).toFixed(3)}) translate3d(0, ${(n * 18).toFixed(1)}px, 0)`;
            }
          }
        }

        /* 10. Footer Oversized 3D Bubble Wordmark (Completes 100% upright by half-scroll!) */
        if (footerWordmark) {
          const r = footerWordmark.getBoundingClientRect();
          if (r.top < vh * 1.15 && r.bottom > -60) {
            const enter = halfComplete(r, vh, 0.42);
            const inv = 1 - enter;
            footerWordmark.style.opacity = (0.25 + enter * 0.75).toFixed(3);
            footerWordmark.style.transform = `perspective(1100px) rotateX(${(inv * 56).toFixed(2)}deg) translate3d(0, ${(inv * 64).toFixed(1)}px, ${(-inv * 140).toFixed(1)}px) scale(${(0.84 + enter * 0.16).toFixed(3)})`;
          }
        }
      }

      const radianceSettled =
        !radianceTrack || Math.abs(CHAPTER_STOPS[desiredChapter] - smoothChapterP) < 0.001;
      const colSettled =
        !collectionsGrid || Math.abs(targetColSec - smoothColSec) < 0.001;

      const settled =
        radianceSettled &&
        colSettled &&
        Math.abs(targetY - smoothY) < 0.06 &&
        Math.abs(smoothVel) < 0.02 &&
        Math.abs(targetMouseX - mouseX) < 0.0015 &&
        Math.abs(targetMouseY - mouseY) < 0.0015;

      if (!settled) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
      }
    }

    function wakeLoop() {
      if (rafId === null) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    window.addEventListener("scroll", wakeLoop, { passive: true });
    window.addEventListener("resize", () => {
      measureLayout();
      wakeLoop();
    }, { passive: true });
    window.addEventListener("load", () => {
      measureLayout();
      wakeLoop();
    });

    /* Smooth Hero Mouse 3D Interaction */
    const heroScene = document.getElementById("heroScene");
    if (heroScene && !REDUCED_MOTION) {
      heroScene.addEventListener("pointermove", (e) => {
        const rect = heroScene.getBoundingClientRect();
        targetMouseX = (e.clientX - rect.left) / rect.width - 0.5;
        targetMouseY = (e.clientY - rect.top) / rect.height - 0.5;
        wakeLoop();
      });
      heroScene.addEventListener("pointerleave", () => {
        targetMouseX = 0;
        targetMouseY = 0;
        wakeLoop();
      });
    }

    /* Initial frame */
    renderFrame();

    /* Silky Desktop Mouse-Wheel Inertia Scroller (Lenis-style glide, mobile stays 100% native!) */
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (isFinePointer && !REDUCED_MOTION) {
      let wheelTarget = window.scrollY;
      let wheelCurrent = window.scrollY;
      let wheelRaf = null;
      let wheelLast = performance.now();

      function tickWheel(now) {
        const dt = clamp(now - wheelLast, 4, 48);
        wheelLast = now;
        wheelCurrent = damp(wheelCurrent, wheelTarget, 0.085, dt);
        if (Math.abs(wheelTarget - wheelCurrent) < 0.5) {
          wheelCurrent = wheelTarget;
          window.scrollTo(0, wheelCurrent);
          wheelRaf = null;
          return;
        }
        window.scrollTo(0, wheelCurrent);
        wheelRaf = requestAnimationFrame(tickWheel);
      }

      window.addEventListener(
        "wheel",
        (e) => {
          // Never hijack zoom, open overlays/drawers/mobile menu, or horizontal/nested scrollers
          if (e.ctrlKey || document.body.classList.contains("no-scroll")) return;
          if (e.target.closest(".overlay.open, .drawer.open, .mobile-nav.open, .search-results, select, textarea")) return;
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

          e.preventDefault();
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          // Sync if user dragged scrollbar or jumped via link
          if (wheelRaf === null) {
            wheelCurrent = window.scrollY;
            wheelTarget = window.scrollY;
          }
          wheelTarget = clamp(wheelTarget + e.deltaY * 1.05, 0, maxScroll);
          if (wheelRaf === null) {
            wheelLast = performance.now();
            wheelRaf = requestAnimationFrame(tickWheel);
          }
          wakeLoop();
        },
        { passive: false }
      );

      // Keep wheelTarget synced when user uses scrollbar / keyboard / anchor jumps
      window.addEventListener(
        "scroll",
        () => {
          if (wheelRaf === null) {
            wheelTarget = window.scrollY;
            wheelCurrent = window.scrollY;
          }
        },
        { passive: true }
      );
    }

    /* Click chapter dots to jump smoothly inside sticky showcase (exact chapter zones!) */
    rDots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.chapter);
        desiredChapter = idx;
        lastStepAt = performance.now();
        wakeLoop();
        if (!radianceTrack) return;
        const top = radianceTrack.offsetTop;
        const span = Math.max(1, radianceTrack.offsetHeight - window.innerHeight);
        const target = top + span * (idx === 0 ? 0.06 : idx === 1 ? 0.42 : 0.80);
        window.scrollTo({ top: target, behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------------
     INTERSECTION OBSERVER — Center-Aligned on Mobile, Early on Desktop
     ------------------------------------------------------------------------ */
  function initObservers() {
    const isMobile = window.innerWidth <= 768;
    const reveals = document.querySelectorAll(".reveal-3d");
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      isMobile
        ? { threshold: 0.14, rootMargin: "-14% 0px -22% 0px" }
        : { threshold: 0.06, rootMargin: "0px 0px -4% 0px" }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const counters = document.querySelectorAll("[data-count]");
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const start = performance.now();
          const dur = 1100;
          function step(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target === 380 ? "380+" : String(target);
          }
          requestAnimationFrame(step);
          countObs.unobserve(el);
        });
      },
      isMobile
        ? { threshold: 0.25, rootMargin: "-12% 0px -20% 0px" }
        : { threshold: 0.18 }
    );
    counters.forEach((c) => countObs.observe(c));
  }

  /* ------------------------------------------------------------------------
     EVENT DELEGATION & WIRING
     ------------------------------------------------------------------------ */
  function initEvents() {
    // Currency selector
    const currencySelect = document.getElementById("currencySelect");
    if (currencySelect) {
      currencySelect.value = state.currency;
      currencySelect.addEventListener("change", (e) => {
        state.currency = e.target.value;
        saveState();
        renderProducts();
        renderWishlistDrawer();
        renderBagDrawer();
        showToast(`Currency updated to ${state.currency}`);
      });
    }

    // Sort selector
    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.sort = e.target.value;
        renderProducts();
      });
    }

    // Filter bar
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        setFilter(pill.dataset.filter);
      });
    });

    function setFilter(cat) {
      state.filter = cat;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        const active = p.dataset.filter === cat;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
      renderProducts();
    }

    // Jump from iconic collection cards & footer links
    document.querySelectorAll("[data-category-jump]").forEach((card) => {
      card.addEventListener("click", () => {
        const cat = card.dataset.categoryJump;
        const grid = document.getElementById("productGrid");
        if (grid && !grid.dataset.limit) {
          setFilter(cat);
          document.getElementById("boutique")?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = `collections.html?category=${encodeURIComponent(cat)}`;
        }
      });
    });

    document.querySelectorAll("[data-footer-filter]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const cat = link.dataset.footerFilter;
        const grid = document.getElementById("productGrid");
        if (grid && !grid.dataset.limit) {
          e.preventDefault();
          setFilter(cat);
          document.getElementById("boutique")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Back-to-Top Smooth Scroll Pill
    document.getElementById("backToTopBtn")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Inline Appointment Form (for salons.html)
    const inlineDate = document.getElementById("inlineApptDate");
    if (inlineDate) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
      inlineDate.min = tomorrow;
      inlineDate.value = tomorrow;
    }

    document.getElementById("inlineAppointmentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inlineApptName")?.value.trim() || "Guest";
      const salon = document.getElementById("inlineApptSalon")?.value || "Dehradun — Rajpur Road";
      const date = document.getElementById("inlineApptDate")?.value || "";
      const code = `UK-${Math.floor(1000 + Math.random() * 9000)}`;
      const wrap = document.getElementById("inlineApptWrap");
      const conf = document.getElementById("inlineApptConfirm");
      if (wrap && conf) {
        wrap.hidden = true;
        conf.hidden = false;
        conf.innerHTML = `
          <span class="eyebrow">Invitation Confirmed (Demo)</span>
          <h3 class="bubble-3d bubble-obsidian appt-title">A Bientôt, <span class="bubble-gold">${escapeHTML(name.split(" ")[0])}</span></h3>
          <span class="confirm-code">${code}</span>
          <p class="appt-sub">Your private suite request at <strong>${escapeHTML(salon)}</strong> for <strong>${escapeHTML(date)}</strong> is saved locally.</p>
          <button type="button" class="btn-pill btn-pill--obsidian" id="inlineApptReset">Book Another Suite</button>
        `;
        document.getElementById("inlineApptReset")?.addEventListener("click", () => {
          wrap.hidden = false;
          conf.hidden = true;
        });
      }
      showToast(`Private suite request ${code} confirmed`);
    });

    // Mobile Nav
    const mobileNav = document.getElementById("mobileNav");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    mobileBtn?.addEventListener("click", () => {
      mobileNav?.classList.add("open");
      mobileNav?.setAttribute("aria-hidden", "false");
      mobileBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");
    });

    document.querySelectorAll("[data-close-mobile]").forEach((el) => {
      el.addEventListener("click", () => {
        mobileNav?.classList.remove("open");
        mobileNav?.setAttribute("aria-hidden", "true");
        mobileBtn?.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
      });
    });

    // Header Icon Buttons
    document.getElementById("searchOpenBtn")?.addEventListener("click", () => {
      renderSearchResults("");
      openOverlay("searchOverlay");
      setTimeout(() => document.getElementById("searchInput")?.focus(), 120);
    });

    document.getElementById("searchInput")?.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    document.getElementById("wishlistOpenBtn")?.addEventListener("click", () => openDrawer("wishlistDrawer"));
    document.getElementById("bagOpenBtn")?.addEventListener("click", () => openDrawer("bagDrawer"));

    // Mobile Floating Dock Actions
    document.getElementById("dockSearchBtn")?.addEventListener("click", () => {
      renderSearchResults("");
      openOverlay("searchOverlay");
      setTimeout(() => document.getElementById("searchInput")?.focus(), 140);
    });
    document.getElementById("dockBagBtn")?.addEventListener("click", () => openDrawer("bagDrawer"));

    // Mobile Collections Swipe Progress Track
    const colGrid = document.getElementById("collectionsGrid");
    const swipeFill = document.getElementById("collectionsSwipeFill");
    if (colGrid && swipeFill) {
      colGrid.addEventListener(
        "scroll",
        () => {
          const max = Math.max(1, colGrid.scrollWidth - colGrid.clientWidth);
          const pct = Math.min(1, Math.max(0, colGrid.scrollLeft / max));
          swipeFill.style.transform = `translateX(${pct * 354}%)`;
        },
        { passive: true }
      );
    }

    // Auto-highlight active page inside the Mobile Navigation Drawer
    const activeFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".mobile-nav__links a").forEach((a) => {
      const href = (a.getAttribute("href") || "").split("?")[0].split("#")[0].toLowerCase();
      a.classList.toggle("is-current", href === activeFile);
      if (href === activeFile) a.setAttribute("aria-current", "page");
    });

    // Mobile Dock Scroll-Spy only when on Home page sections
    const dockLinks = document.querySelectorAll("[data-dock-link]");
    const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    dockLinks.forEach((link) => {
      const page = link.dataset.dockPage;
      if (page && page.toLowerCase() === currentPage) {
        link.classList.add("is-active");
      }
    });
    const spySections = currentPage === "index.html"
      ? ["top", "collections", "boutique"].map((id) => ({ id, el: document.getElementById(id) })).filter((s) => s.el)
      : [];
    if (dockLinks.length && spySections.length) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            dockLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.dockLink === id);
            });
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
      );
      spySections.forEach((s) => spyObs.observe(s.el));
    }

    // Salon City Tabs
    document.querySelectorAll(".salon-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.salon;
        const info = SALONS[key];
        if (!info) return;
        document.querySelectorAll(".salon-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById("salonName").textContent = info.name;
        document.getElementById("salonAddress").textContent = info.address;
        document.getElementById("salonHours").textContent = info.hours;
      });
    });

    // Newsletter Form
    document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("newsletterEmail");
      if (!input || !input.value.trim()) return;
      showToast("Welcome to Nanda Himalayan Previews");
      input.value = "";
    });

    // Appointment Form
    const apptDate = document.getElementById("apptDate");
    if (apptDate) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
      apptDate.min = tomorrow;
      apptDate.value = tomorrow;
    }

    document.getElementById("appointmentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("apptName")?.value.trim() || "Guest";
      const salon = document.getElementById("apptSalon")?.value || "Dehradun — Rajpur Road";
      const date = document.getElementById("apptDate")?.value || "";
      const code = `UK-${Math.floor(1000 + Math.random() * 9000)}`;
      const wrap = document.getElementById("appointmentFormWrap");
      const conf = document.getElementById("appointmentConfirmation");
      if (wrap && conf) {
        wrap.hidden = true;
        conf.hidden = false;
        conf.innerHTML = `
          <span class="eyebrow">Invitation Confirmed (Demo)</span>
          <h3 class="bubble-3d bubble-obsidian appt-title">A Bientôt, <span class="bubble-gold">${escapeHTML(name.split(" ")[0])}</span></h3>
          <span class="confirm-code">${code}</span>
          <p class="appt-sub">We look forward to welcoming you at <strong>${escapeHTML(salon)}</strong> on <strong>${escapeHTML(date)}</strong>.</p>
          <button class="btn-pill btn-pill--obsidian" data-close-overlay="appointmentOverlay">Return to Maison</button>
        `;
      }
      showToast(`Private suite request ${code} created`);
    });

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      const wishBtn = e.target.closest("[data-toggle-wish]");
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const addBagBtn = e.target.closest("[data-add-bag]");
      if (addBagBtn) {
        e.stopPropagation();
        addToBag(addBagBtn.dataset.addBag);
        if (addBagBtn.classList.contains("btn-micro")) {
          const orig = addBagBtn.textContent;
          addBagBtn.classList.add("is-added");
          addBagBtn.textContent = "Added ✓";
          setTimeout(() => {
            addBagBtn.classList.remove("is-added");
            addBagBtn.textContent = orig;
          }, 1100);
        }
        return;
      }

      const viewBtn = e.target.closest("[data-view-mode]");
      if (viewBtn) {
        const mode = viewBtn.dataset.viewMode;
        const grid = document.getElementById("productGrid");
        if (grid) {
          grid.classList.toggle("is-editorial", mode === "editorial");
        }
        document.querySelectorAll("[data-view-mode]").forEach((b) => {
          const active = b.dataset.viewMode === mode;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        return;
      }

      const moveBtn = e.target.closest("[data-move-to-bag]");
      if (moveBtn) {
        const id = moveBtn.dataset.moveToBag;
        addToBag(id);
        toggleWishlist(id);
        closeOverlay("wishlistDrawer");
        openDrawer("bagDrawer");
        return;
      }

      const qvTrigger = e.target.closest("[data-quick-view]");
      if (qvTrigger) {
        openQuickView(qvTrigger.dataset.quickView);
        return;
      }

      const searchPick = e.target.closest("[data-search-pick]");
      if (searchPick) {
        closeOverlay("searchOverlay");
        openQuickView(searchPick.dataset.searchPick);
        return;
      }

      const openAppt = e.target.closest("[data-open-appointment]");
      if (openAppt) {
        const wrap = document.getElementById("appointmentFormWrap");
        const conf = document.getElementById("appointmentConfirmation");
        if (wrap && conf) {
          wrap.hidden = false;
          conf.hidden = true;
        }
        openOverlay("appointmentOverlay");
        return;
      }

      const closeOv = e.target.closest("[data-close-overlay]");
      if (closeOv) {
        closeOverlay(closeOv.dataset.closeOverlay);
        return;
      }

      const closeDr = e.target.closest("[data-close-drawer]");
      if (closeDr) {
        closeOverlay(closeDr.dataset.closeDrawer);
        return;
      }

      const inc = e.target.closest("[data-bag-inc]");
      if (inc) {
        const item = state.bag.find((x) => x.key === inc.dataset.bagInc);
        if (item) {
          item.qty += 1;
          saveState();
          updateCounts();
          renderBagDrawer();
        }
        return;
      }

      const dec = e.target.closest("[data-bag-dec]");
      if (dec) {
        const idx = state.bag.findIndex((x) => x.key === dec.dataset.bagDec);
        if (idx !== -1) {
          state.bag[idx].qty -= 1;
          if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
          saveState();
          updateCounts();
          renderBagDrawer();
        }
        return;
      }

      const rem = e.target.closest("[data-bag-remove]");
      if (rem) {
        state.bag = state.bag.filter((x) => x.key !== rem.dataset.bagRemove);
        saveState();
        updateCounts();
        renderBagDrawer();
      }
    });

    // Escape closes active modal/drawer/mobile menu
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      document.querySelectorAll(".overlay.open, .drawer.open").forEach((el) => {
        closeOverlay(el.id);
      });
      if (mobileNav?.classList.contains("open")) {
        mobileNav.classList.remove("open");
        mobileNav.setAttribute("aria-hidden", "true");
        mobileBtn?.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
      }
    });
  }

  /* ------------------------------------------------------------------------
     GULOBAND PORTAL ZOOM REVEAL (collections.html)
     Pure GPU transform + opacity, zero layout reads per frame (low-end ready!)
     ------------------------------------------------------------------------ */
  function initGulobandPortal() {
    const track = document.getElementById("gulobandPortal");
    if (!track) return;

    const frame = document.getElementById("portalFrame");
    const stage = document.getElementById("portalStage");
    const copy = document.getElementById("portalCopy");
    const reveal = document.getElementById("portalReveal");
    const fill = document.getElementById("portalBarFill");

    // Wire smooth skip/enter anchor buttons
    document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const sel = btn.getAttribute("data-scroll-target");
        const target = sel ? document.querySelector(sel) : null;
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
      });
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cachedTop = 0;
    let cachedSpan = 1;
    let smoothP = 0;
    let rafId = null;
    let lastT = performance.now();

    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const damp = (cur, tgt, ease, dt) => cur + (tgt - cur) * (1 - Math.pow(1 - ease, clamp(dt / 16.667, 0.25, 3)));
    const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    function measure() {
      const r = track.getBoundingClientRect();
      cachedTop = r.top + window.scrollY;
      cachedSpan = Math.max(1, track.offsetHeight - window.innerHeight);
    }
    measure();

    function tick(now = performance.now()) {
      const dt = clamp(now - lastT, 4, 48);
      lastT = now;

      const raw = clamp((window.scrollY - cachedTop) / cachedSpan, 0, 1);
      smoothP = damp(smoothP, raw, 0.085, dt);
      if (Math.abs(raw - smoothP) < 0.001) smoothP = raw;

      const isSmall = window.innerWidth <= 768;
      // Zoom smoothly from 1.0 -> 2.5 (desktop) or 2.15 (mobile, gentler GPU load)
      const zoomMax = isSmall ? 2.15 : 2.5;
      const zT = easeInOut(clamp(smoothP / 0.82, 0, 1));
      const scale = 1 + zT * (zoomMax - 1);

      if (frame) {
        frame.style.transform = `scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1)`;
      }

      // Fade out Guloband stage smoothly in the back half so revealed vault takes center stage
      const stageOp = 1 - clamp((smoothP - 0.36) / 0.42, 0, 1);
      if (stage) {
        stage.style.opacity = stageOp.toFixed(3);
        stage.style.pointerEvents = stageOp < 0.08 ? "none" : "auto";
      }

      // Gently lift & fade opening headline
      const copyOp = 1 - clamp(smoothP / 0.32, 0, 1);
      if (copy) {
        copy.style.opacity = copyOp.toFixed(3);
        copy.style.transform = `translate3d(0, ${(-smoothP * 70).toFixed(1)}px, 0)`;
      }

      // Reveal "12 Heirloom Creations" underneath as Guloband opens up
      const revT = clamp((smoothP - 0.38) / 0.44, 0, 1);
      const revE = 1 - Math.pow(1 - revT, 3);
      if (reveal) {
        reveal.style.opacity = revE.toFixed(3);
        reveal.style.transform = `translate3d(0, ${((1 - revE) * 30).toFixed(1)}px, 0) scale(${(0.93 + revE * 0.07).toFixed(3)})`;
      }

      if (fill) {
        fill.style.width = `${(smoothP * 100).toFixed(1)}%`;
      }

      if (Math.abs(raw - smoothP) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function wake() {
      if (rafId === null) {
        lastT = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", () => {
      measure();
      wake();
    }, { passive: true });
    window.addEventListener("load", () => {
      measure();
      wake();
    });

    tick();
  }

  /* ------------------------------------------------------------------------
     INITIALIZE
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    // Apply URL ?category= or page-level initial category before rendering
    const grid = document.getElementById("productGrid");
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    const initialCat = paramCat || (grid ? grid.dataset.initialCategory : null);
    if (initialCat) {
      state.filter = initialCat;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        const active = p.dataset.filter === initialCat;
        p.classList.toggle("active", active);
        p.setAttribute("aria-selected", String(active));
      });
    }

    renderProducts();
    updateCounts();
    bindTiltCards(document.querySelectorAll(".tilt-card"));
    initObservers();
    initScrollEngine();
    initGulobandPortal();
    initEvents();

    // If visitor arrived with a specific ?category= link, skip intro straight to the filtered boutique!
    if (paramCat && document.getElementById("gulobandPortal")) {
      const target = document.getElementById("boutique");
      if (target) {
        setTimeout(() => {
          window.scrollTo({ top: target.offsetTop, behavior: "auto" });
        }, 60);
      }
    }
  });
})();
