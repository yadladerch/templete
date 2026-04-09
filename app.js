const $ = (selector) => document.querySelector(selector);

function whatsappLink(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

function applySeo() {
  document.title = SITE_CONFIG.seo.title;
  document.querySelector('meta[name="description"]').setAttribute("content", SITE_CONFIG.seo.description);
}

function renderBaseData() {
  document.documentElement.style.setProperty("--hero-bg", `url('${SITE_CONFIG.heroBackground}')`);
  document.documentElement.style.setProperty("--steps-bg", `url('${SITE_CONFIG.stepsBackground}')`);

  $("#businessName").textContent = SITE_CONFIG.businessName;
  $("#shortTagline").textContent = SITE_CONFIG.shortTagline;
  $("#heroTitle").textContent = SITE_CONFIG.heroTitle;
  $("#heroText").textContent = SITE_CONFIG.heroText;
  $("#aboutTitle").textContent = SITE_CONFIG.aboutTitle;
  $("#aboutText").textContent = SITE_CONFIG.aboutText;
  $("#whyTitle").textContent = SITE_CONFIG.whyTitle;
  $("#contactTitle").textContent = SITE_CONFIG.contactTitle;
  $("#businessInfoTitle").textContent = SITE_CONFIG.businessInfoTitle;
  $("#serviceArea").textContent = SITE_CONFIG.serviceArea;
  $("#businessInfoName").textContent = SITE_CONFIG.businessName;
  $("#footerText").textContent = `${SITE_CONFIG.businessName} | ${SITE_CONFIG.copyrightText} ${new Date().getFullYear()}`;

  const waUrl = whatsappLink(SITE_CONFIG.whatsappNumber, SITE_CONFIG.whatsappMessage);
  ["#whatsappBtnHero", "#whatsappBtnSteps", "#whatsappBtnAbout", "#whatsappBtnGallery", "#whatsappBtnTrust", "#floatingWhatsapp", "#whatsappRow"].forEach((id) => {
    $(id).href = waUrl;
  });

  $("#phoneRow").href = `tel:${SITE_CONFIG.phone.replace(/-/g, "")}`;
  $("#phoneRow").innerHTML = `<span>טלפון</span><span>${SITE_CONFIG.phone}</span>`;
  $("#whatsappRow").innerHTML = `<span>וואטסאפ</span><span>${SITE_CONFIG.phone}</span>`;

  $("#heroBullets").innerHTML = SITE_CONFIG.heroBullets.map((item) => `<li>${item}</li>`).join("");
  $("#navLinks").innerHTML = SITE_CONFIG.navItems.map((item) => `<a href="${item.href}">${item.label}</a>`).join("");

  $("#servicesGrid").innerHTML = SITE_CONFIG.services
    .map((service) => `
      <article class="service-card">
        <div class="service-icon"><i class="${service.iconClass}"></i></div>
        <h3>${service.title}</h3>
      </article>`)
    .join("");

  $("#stepsGrid").innerHTML = SITE_CONFIG.steps
    .map((step, index) => `
      <article class="step">
        <div class="step-index">${index + 1}</div>
        <h3>${step.title}</h3>
        <p>${step.text}</p>
      </article>`)
    .join("");

  $("#whyList").innerHTML = SITE_CONFIG.whyItems.map((item) => `<li>${item}</li>`).join("");

  $("#galleryGrid").innerHTML = SITE_CONFIG.gallery
    .map((src, index) => `<button class="gallery-item" data-src="${src}" aria-label="פתח תמונה ${index + 1}"><img src="${src}" alt="תמונת עבודה ${index + 1}" loading="lazy" /></button>`)
    .join("");

  $("#reviewsScroller").innerHTML = SITE_CONFIG.reviews
    .map((review) => `
      <article class="review-card">
        <div class="review-head">
          <span class="review-source"><i class="fa-brands fa-google"></i> Google</span>
          <span class="review-stars">★★★★★</span>
        </div>
        <p class="review-quote">${review.text}</p>
        <div class="review-author">${review.author}</div>
      </article>`)
    .join("");
}

function setupMenu() {
  const nav = $("#navLinks");
  const toggle = $("#menuToggle");

  toggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") nav.classList.remove("open");
  });
}

function setupGalleryLightbox() {
  const lightbox = $("#lightbox");
  const image = $("#lightboxImage");

  $("#galleryGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".gallery-item");
    if (!btn) return;
    image.src = btn.dataset.src;
    lightbox.classList.add("open");
  });

  function close() {
    lightbox.classList.remove("open");
    image.src = "";
  }

  $("#lightboxClose").addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
}

function setupAccessibilityWidget() {
  const root = document.documentElement;
  const toggle = $("#accessibilityToggle");
  const panel = $("#accessibilityPanel");

  let fontScale = 100;

  toggle.addEventListener("click", () => {
    const open = panel.classList.toggle("open");
    panel.setAttribute("aria-hidden", String(!open));
  });

  panel.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-action]");
    if (!button) return;

    const action = button.dataset.action;

    if (action === "inc-font") {
      fontScale = Math.min(130, fontScale + 5);
      root.style.setProperty("--font-scale", `${fontScale}%`);
      return;
    }

    if (action === "dec-font") {
      fontScale = Math.max(85, fontScale - 5);
      root.style.setProperty("--font-scale", `${fontScale}%`);
      return;
    }

    if (action === "high-contrast") root.classList.toggle("acc-high-contrast");
    if (action === "grayscale") root.classList.toggle("acc-grayscale");
    if (action === "underline-links") root.classList.toggle("acc-underline-links");
    if (action === "readable-font") root.classList.toggle("acc-readable-font");

    if (action === "reset") {
      fontScale = 100;
      root.style.setProperty("--font-scale", "100%");
      root.classList.remove("acc-high-contrast", "acc-grayscale", "acc-underline-links", "acc-readable-font");
    }
  });

  document.addEventListener("click", (e) => {
    const insidePanel = panel.contains(e.target);
    const isToggle = toggle.contains(e.target);
    if (!insidePanel && !isToggle) {
      panel.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
    }
  });
}

applySeo();
renderBaseData();
setupMenu();
setupGalleryLightbox();
setupAccessibilityWidget();
