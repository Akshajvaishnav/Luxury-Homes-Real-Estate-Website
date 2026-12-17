(function () {
  "use strict";

  const cfg = window.LUXURY_HOMES_CONFIG;
  if (!cfg) return;

  document.documentElement.classList.add("js-ready");

  // Helper: safely read nested config key like "brand.phoneDisplay"
  function getConfigValue(path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), cfg);
  }

  // 1. Hydrate simple [data-config] text bindings & media/contact links
  function hydrateStaticBindings() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-config"));
      if (val !== null) el.textContent = val;
    });

    const reraQrImages = [
      document.getElementById("header-rera-qr"),
      document.getElementById("footer-rera-qr"),
      document.getElementById("modal-rera-qr-img")
    ];
    reraQrImages.forEach((img) => {
      if (img) {
        img.src = cfg.rera.projectReraQrImage;
        img.alt = cfg.rera.projectReraQrAlt;
      }
    });

    const modalReraNum = document.getElementById("modal-rera-number");
    if (modalReraNum) modalReraNum.textContent = cfg.rera.projectReraNumber;

    ["header-call-btn", "contact-call-link", "mobile-call-btn"].forEach((id) => {
      const link = document.getElementById(id);
      if (link) link.href = cfg.brand.phoneHref;
    });

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Render Featured Projects (Section 4)
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(cfg.projects)) return;

    grid.innerHTML = "";
    cfg.projects.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const imgWrap = document.createElement("div");
      imgWrap.className = "project-image-wrap";
      const img = document.createElement("img");
      img.src = proj.image;
      img.alt = proj.name;
      img.loading = "lazy";
      const badge = document.createElement("span");
      badge.className = "project-badge";
      badge.textContent = proj.badge;
      imgWrap.append(img, badge);

      const body = document.createElement("div");
      body.className = "project-body";

      const loc = document.createElement("p");
      loc.className = "project-location";
      loc.textContent = proj.location;

      const title = document.createElement("h3");
      title.className = "project-name";
      title.textContent = proj.name;

      const configs = document.createElement("p");
      configs.className = "project-configs";
      const cfgStrong = document.createElement("strong");
      cfgStrong.textContent = "Configurations: ";
      configs.append(cfgStrong, document.createTextNode(proj.configurations));

      const ul = document.createElement("ul");
      ul.className = "project-highlights";
      proj.highlights.forEach((h) => {
        const li = document.createElement("li");
        li.textContent = h;
        ul.appendChild(li);
      });

      const reraPill = document.createElement("div");
      reraPill.className = "project-rera-pill";
      reraPill.textContent = `RERA: ${proj.reraNumber}`;

      const actions = document.createElement("div");
      actions.className = "project-actions";

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "btn btn-outline-navy";
      detailsBtn.textContent = "View Details";
      detailsBtn.addEventListener("click", () => openProjectModal(proj));

      const enquireBtn = document.createElement("button");
      enquireBtn.type = "button";
      enquireBtn.className = "btn btn-gold";
      enquireBtn.textContent = "Enquire Now";
      enquireBtn.addEventListener("click", () =>
        openEnquiryModal({
          title: `Enquire for ${proj.name}`,
          subtitle: `Receive official floor plans, RERA details & latest availability for ${proj.name}.`,
          context: `Project: ${proj.name}`
        })
      );

      actions.append(detailsBtn, enquireBtn);
      body.append(loc, title, configs, ul, reraPill, actions);
      card.append(imgWrap, body);
      grid.appendChild(card);
    });
  }

  // 3. Render Project Overview (Section 5)
  function renderOverview() {
    const ov = cfg.projectOverview;
    if (!ov) return;

    const tag = document.getElementById("overview-tag");
    const title = document.getElementById("overview-title");
    const intro = document.getElementById("overview-intro");
    const img = document.getElementById("overview-image");
    const specsGrid = document.getElementById("overview-specs");
    const hlList = document.getElementById("overview-highlights");
    const lifeList = document.getElementById("overview-lifestyle");

    if (tag) tag.textContent = ov.sectionTag;
    if (title) title.textContent = ov.title;
    if (intro) intro.textContent = ov.introduction;
    if (img) img.src = ov.image;

    const imgTrigger = document.getElementById("overview-image-trigger");
    if (imgTrigger) {
      const openMasterPlan = () =>
        openLightbox({
          kicker: "BROCHURE MASTER PLAN",
          title: "Master Site Layout (22 Zones)",
          src: ov.image,
          caption: "Full master plan layout showing Phases 1–4, pool deck, courts, and internal roads.",
          enquireContext: "Master Site Plan Enquiry"
        });
      imgTrigger.onclick = openMasterPlan;
      imgTrigger.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openMasterPlan();
        }
      };
    }

    const contactProj = document.getElementById("contact-project");
    if (contactProj && Array.isArray(cfg.projects)) {
      contactProj.innerHTML = "";
      cfg.projects.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.name;
        opt.textContent = p.name;
        contactProj.appendChild(opt);
      });
      const recOpt = document.createElement("option");
      recOpt.value = "Recommend Best Options";
      recOpt.textContent = "Recommend Best Options";
      contactProj.appendChild(recOpt);
    }

    if (specsGrid) {
      specsGrid.innerHTML = "";
      ov.specs.forEach((s) => {
        const box = document.createElement("div");
        box.className = "spec-box";
        const lbl = document.createElement("span");
        lbl.className = "spec-label";
        lbl.textContent = s.label;
        const val = document.createElement("span");
        val.className = "spec-value";
        val.textContent = s.value;
        box.append(lbl, val);
        specsGrid.appendChild(box);
      });
    }

    if (hlList) {
      hlList.innerHTML = "";
      ov.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        hlList.appendChild(li);
      });
    }

    if (lifeList) {
      lifeList.innerHTML = "";
      ov.lifestyleFeatures.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        lifeList.appendChild(li);
      });
    }
  }

  // 4. Render Floor Plans (Section 6) with filtering
  function renderFloorPlans(filter = "all") {
    const grid = document.getElementById("floorplans-grid");
    if (!grid || !Array.isArray(cfg.floorPlans)) return;

    const items =
      filter === "all" ? cfg.floorPlans : cfg.floorPlans.filter((fp) => fp.category === filter);

    grid.innerHTML = "";
    items.forEach((fp) => {
      const card = document.createElement("article");
      card.className = "floorplan-card";

      const thumb = document.createElement("div");
      thumb.className = "floorplan-thumb";
      thumb.setAttribute("role", "button");
      thumb.setAttribute("tabindex", "0");
      thumb.setAttribute("aria-label", `Zoom ${fp.title} floor plan`);
      const img = document.createElement("img");
      img.src = fp.image;
      img.alt = `${fp.title} Illustrative Floor Plan`;
      img.loading = "lazy";
      const zoomBadge = document.createElement("span");
      zoomBadge.className = "floorplan-zoom-badge";
      zoomBadge.textContent = "Click to Zoom";
      thumb.append(img, zoomBadge);

      const triggerLightbox = () =>
        openLightbox({
          kicker: "FLOOR PLAN PREVIEW (ILLUSTRATIVE)",
          title: fp.title,
          src: fp.image,
          caption: `${fp.title} • Area: ${fp.area} • Price: ${fp.price}`,
          enquireContext: fp.title
        });

      thumb.addEventListener("click", triggerLightbox);
      thumb.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerLightbox();
        }
      });

      const body = document.createElement("div");
      body.className = "floorplan-body";

      const sub = document.createElement("p");
      sub.className = "floorplan-subtitle";
      sub.textContent = fp.subtitle;

      const h3 = document.createElement("h3");
      h3.textContent = fp.title;

      const meta = document.createElement("div");
      meta.className = "floorplan-meta";
      meta.innerHTML = "";

      const areaDiv = document.createElement("div");
      const areaLbl = document.createElement("span");
      areaLbl.textContent = "Area (Editable)";
      const areaVal = document.createElement("strong");
      areaVal.textContent = fp.area;
      areaDiv.append(areaLbl, areaVal);

      const priceDiv = document.createElement("div");
      const priceLbl = document.createElement("span");
      priceLbl.textContent = "Price (Editable)";
      const priceVal = document.createElement("strong");
      priceVal.textContent = fp.price;
      priceDiv.append(priceLbl, priceVal);

      meta.append(areaDiv, priceDiv);

      const ul = document.createElement("ul");
      ul.className = "floorplan-points";
      fp.highlights.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        ul.appendChild(li);
      });

      const actions = document.createElement("div");
      actions.className = "floorplan-actions";

      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "btn btn-outline-navy";
      viewBtn.textContent = "View Floor Plan";
      viewBtn.addEventListener("click", triggerLightbox);

      const enqBtn = document.createElement("button");
      enqBtn.type = "button";
      enqBtn.className = "btn btn-gold";
      enqBtn.textContent = "Enquire Now";
      enqBtn.addEventListener("click", () =>
        openEnquiryModal({
          title: `Enquire for ${fp.title}`,
          subtitle: "Get full dimension layout PDF, tower options & current availability.",
          config: fp.title,
          context: `Floor Plan Enquiry: ${fp.title}`
        })
      );

      actions.append(viewBtn, enqBtn);
      body.append(sub, h3, meta, ul, actions);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  }

  // 5. Render Price List (Section 7)
  function renderPriceList() {
    const tbody = document.getElementById("price-table-body");
    if (!tbody || !Array.isArray(cfg.priceList)) return;

    tbody.innerHTML = "";
    cfg.priceList.forEach((row) => {
      const tr = document.createElement("tr");

      const tdCfg = document.createElement("td");
      const title = document.createElement("span");
      title.className = "price-config-title";
      title.textContent = row.configuration;
      const note = document.createElement("span");
      note.className = "price-config-note";
      note.textContent = row.typeNote;
      tdCfg.append(title, note);

      const tdArea = document.createElement("td");
      tdArea.textContent = row.area;

      const tdPrice = document.createElement("td");
      tdPrice.className = "price-highlight";
      tdPrice.textContent = row.startingPrice;

      const tdPlan = document.createElement("td");
      tdPlan.textContent = row.paymentPlan;

      const tdAction = document.createElement("td");
      tdAction.className = "text-right";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-gold btn-sm";
      btn.textContent = "Request Latest Price";
      btn.addEventListener("click", () =>
        openEnquiryModal({
          title: `Latest Price Sheet — ${row.configuration}`,
          subtitle: "Receive the updated developer cost sheet, floor rise & payment plan.",
          config: row.configuration,
          context: `Price List Request: ${row.configuration}`
        })
      );
      tdAction.appendChild(btn);

      tr.append(tdCfg, tdArea, tdPrice, tdPlan, tdAction);
      tbody.appendChild(tr);
    });
  }

  // 6. Render Gallery (Section 9)
  function renderGallery(category = "All") {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !Array.isArray(cfg.gallery)) return;

    const items =
      category === "All" ? cfg.gallery : cfg.gallery.filter((item) => item.category === category);

    grid.innerHTML = "";
    items.forEach((item) => {
      const fig = document.createElement("figure");
      fig.className = "gallery-item";
      fig.style.margin = "0";
      fig.setAttribute("role", "button");
      fig.setAttribute("tabindex", "0");

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title;
      img.loading = "lazy";

      const cap = document.createElement("figcaption");
      cap.className = "gallery-caption";
      const tag = document.createElement("span");
      tag.textContent = item.category;
      const h3 = document.createElement("h3");
      h3.textContent = item.title;
      cap.append(tag, h3);

      const openImg = () =>
        openLightbox({
          kicker: `GALLERY • ${item.category.toUpperCase()}`,
          title: item.title,
          src: item.src,
          caption: item.caption,
          enquireContext: `Gallery View: ${item.title}`
        });

      fig.addEventListener("click", openImg);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openImg();
        }
      });

      fig.append(img, cap);
      grid.appendChild(fig);
    });
  }

  // 7. Render Location Highlights (Section 10)
  function renderLocationAdvantages() {
    const container = document.getElementById("location-cards");
    if (!container || !Array.isArray(cfg.locationAdvantages)) return;

    container.innerHTML = "";
    cfg.locationAdvantages.forEach((loc) => {
      const card = document.createElement("div");
      card.className = "location-card";

      const dist = document.createElement("span");
      dist.className = "location-dist";
      dist.textContent = loc.distance;

      const h3 = document.createElement("h3");
      h3.textContent = loc.title;

      const p = document.createElement("p");
      p.textContent = loc.detail;

      card.append(dist, h3, p);
      container.appendChild(card);
    });
  }

  // ==========================================================================
  // MODAL CONTROLLERS
  // ==========================================================================
  const enquiryModal = document.getElementById("enquiry-modal");
  const reraModal = document.getElementById("rera-modal");
  const lightboxModal = document.getElementById("lightbox-modal");
  const projectModal = document.getElementById("project-modal");

  function showModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    [enquiryModal, reraModal, lightboxModal, projectModal].forEach((m) => {
      if (m && !m.hidden) {
        m.hidden = true;
        m.setAttribute("aria-hidden", "true");
      }
    });
    document.body.style.overflow = "";
  }

  function openEnquiryModal({ title, subtitle, config, context, submitLabel } = {}) {
    const mTitle = document.getElementById("modal-title");
    const mSub = document.getElementById("modal-subtitle");
    const mConfig = document.getElementById("modal-config");
    const mCtx = document.getElementById("modal-context");
    const mBtn = document.getElementById("modal-submit-btn");

    if (mTitle) mTitle.textContent = title || "Enquire Now";
    if (mSub) mSub.textContent = subtitle || "Share your details for verified floor plans, pricing & site visit scheduling.";
    if (mCtx) mCtx.value = context || title || "General Enquiry";
    if (mBtn) mBtn.textContent = submitLabel || "Submit Enquiry";

    if (mConfig && config) {
      const matched = Array.from(mConfig.options).find((opt) =>
        config.toLowerCase().includes(opt.value.slice(0, 5).toLowerCase())
      );
      if (matched) mConfig.value = matched.value;
    }

    showModal(enquiryModal);
    setTimeout(() => {
      const nameInput = document.getElementById("modal-name");
      if (nameInput) nameInput.focus();
    }, 60);
  }

  function openLightbox({ kicker, title, src, caption, enquireContext }) {
    const kEl = document.getElementById("lightbox-kicker");
    const tEl = document.getElementById("lightbox-title");
    const imgEl = document.getElementById("lightbox-img");
    const capEl = document.getElementById("lightbox-caption");
    const enqBtn = document.getElementById("lightbox-enquire-btn");

    if (kEl) kEl.textContent = kicker || "PREVIEW";
    if (tEl) tEl.textContent = title || "Architectural View";
    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = title || "Preview";
    }
    if (capEl) capEl.textContent = caption || "";
    if (enqBtn) {
      enqBtn.onclick = () => {
        closeAllModals();
        openEnquiryModal({
          title: `Enquire — ${title}`,
          subtitle: "Request high-resolution details, availability & pricing from our advisory team.",
          config: title,
          context: enquireContext || title
        });
      };
    }

    showModal(lightboxModal);
  }

  function openProjectModal(proj) {
    const container = document.getElementById("project-modal-content");
    if (!container) return;

    container.innerHTML = "";
    const grid = document.createElement("div");
    grid.className = "project-modal-grid";

    const img = document.createElement("img");
    img.src = proj.image;
    img.alt = proj.name;

    const info = document.createElement("div");
    const kicker = document.createElement("span");
    kicker.className = "form-kicker";
    kicker.textContent = proj.badge;

    const title = document.createElement("h3");
    title.id = "pm-title";
    title.style.fontFamily = "var(--font-display)";
    title.style.fontSize = "1.75rem";
    title.style.margin = "4px 0 6px";
    title.style.color = "var(--navy-900)";
    title.textContent = proj.name;

    const loc = document.createElement("p");
    loc.style.margin = "0 0 10px";
    loc.style.fontWeight = "600";
    loc.style.color = "var(--gold-600)";
    loc.textContent = proj.location;

    const desc = document.createElement("p");
    desc.style.fontSize = "0.9rem";
    desc.style.color = "var(--slate-600)";
    desc.textContent = proj.overviewSummary;

    const meta = document.createElement("p");
    meta.style.fontSize = "0.88rem";
    meta.innerHTML = "";
    const b1 = document.createElement("strong");
    b1.textContent = "Configurations: ";
    meta.append(b1, document.createTextNode(proj.configurations));

    const rera = document.createElement("div");
    rera.className = "project-rera-pill";
    rera.textContent = `Project RERA: ${proj.reraNumber} • ${proj.priceHint}`;

    const ul = document.createElement("ul");
    ul.className = "project-highlights";
    proj.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      ul.appendChild(li);
    });

    const btnRow = document.createElement("div");
    btnRow.style.display = "flex";
    btnRow.style.gap = "10px";
    btnRow.style.flexWrap = "wrap";

    const btnEnq = document.createElement("button");
    btnEnq.type = "button";
    btnEnq.className = "btn btn-gold";
    btnEnq.textContent = "Enquire & Get Price Sheet";
    btnEnq.addEventListener("click", () => {
      closeAllModals();
      openEnquiryModal({
        title: `Enquire for ${proj.name}`,
        subtitle: "Get complete project brochure, verified RERA copy & unit availability.",
        context: `Project Details Modal: ${proj.name}`
      });
    });

    const btnVisit = document.createElement("button");
    btnVisit.type = "button";
    btnVisit.className = "btn btn-navy";
    btnVisit.textContent = "Book Free Site Visit";
    btnVisit.addEventListener("click", () => {
      closeAllModals();
      openEnquiryModal({
        title: `Site Visit — ${proj.name}`,
        subtitle: "Schedule a complimentary guided visit with our senior property advisor.",
        context: `Site Visit Request: ${proj.name}`,
        submitLabel: "Confirm Site Visit Request"
      });
    });

    btnRow.append(btnEnq, btnVisit);
    info.append(kicker, title, loc, desc, meta, ul, rera, btnRow);
    grid.append(img, info);
    container.appendChild(grid);
    showModal(projectModal);
  }

  // Modal Triggers & Close Handlers
  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-open-modal");
      if (mode === "brochure") {
        openEnquiryModal({
          title: "Download Project Brochure",
          subtitle: "Enter your details to receive the latest digital project brochure & layout pack.",
          context: "Download Brochure Request",
          submitLabel: "Request Brochure Download"
        });
      } else if (mode === "site-visit") {
        openEnquiryModal({
          title: "Book a Free Guided Site Visit",
          subtitle: "Experience the project location, sample flats & amenities with our property advisor.",
          context: "Book Free Site Visit",
          submitLabel: "Book Free Site Visit"
        });
      } else if (mode === "price-sheet") {
        openEnquiryModal({
          title: "Download Detailed Cost Sheet",
          subtitle: "Get configuration-wise pricing, floor rise & payment plan options.",
          context: "Download Cost Sheet Request",
          submitLabel: "Request Latest Price Sheet"
        });
      } else {
        openEnquiryModal();
      }
    });
  });

  const reraTrigger = document.getElementById("rera-qr-trigger");
  if (reraTrigger) {
    reraTrigger.addEventListener("click", () => showModal(reraModal));
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  [enquiryModal, reraModal, lightboxModal, projectModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // ==========================================================================
  // WHATSAPP & TOAST HELPERS
  // ==========================================================================
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 5200);
  }

  function openWhatsApp(customMessage) {
    const text = encodeURIComponent(customMessage || cfg.brand.whatsappDefaultMsg);
    const url = `https://wa.me/${cfg.brand.whatsappNumber}?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  ["hero-whatsapp-btn", "contact-whatsapp-btn", "floating-whatsapp-btn", "mobile-whatsapp-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (id === "hero-whatsapp-btn") {
        const name = (document.getElementById("hero-name")?.value || "").trim();
        const config = document.getElementById("hero-config")?.value || "Residential Property";
        const msg = name
          ? `Hello Luxury Homes Team, my name is ${name}. I am interested in ${config} in Noida / Greater Noida West.`
          : cfg.brand.whatsappDefaultMsg;
        openWhatsApp(msg);
      } else {
        openWhatsApp();
      }
    });
  });

  // ==========================================================================
  // LEAD FORM VALIDATION & SUBMISSION HANDLER
  // ==========================================================================
  function attachFormHandler(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const rawPhone = String(data.get("phone") || "").replace(/\D/g, "");
      const consent = data.get("consent");

      if (name.length < 2) {
        showToast("Please enter your full name so our advisor can assist you.");
        form.querySelector('input[name="name"]')?.focus();
        return;
      }

      if (!/^[6-9]\d{9}$/.test(rawPhone) && rawPhone.length !== 10) {
        showToast("Please enter a valid 10-digit mobile / WhatsApp number.");
        form.querySelector('input[name="phone"]')?.focus();
        return;
      }

      if (!consent) {
        showToast("Please confirm authorization so our team can reach out to you.");
        return;
      }

      const submission = {
        name,
        phone: `+91${rawPhone}`,
        email: String(data.get("email") || "").trim(),
        configuration: String(data.get("configuration") || ""),
        purpose: String(data.get("purpose") || data.get("context") || ""),
        project: String(data.get("project") || ""),
        visitDate: String(data.get("visitDate") || ""),
        message: String(data.get("message") || "").trim(),
        source: form.getAttribute("data-form-source") || "Website Form",
        submittedAt: new Date().toISOString()
      };

      try {
        const existing = JSON.parse(localStorage.getItem("luxury_homes_leads") || "[]");
        existing.push(submission);
        localStorage.setItem("luxury_homes_leads", JSON.stringify(existing));
      } catch (_) {
        // Ignore storage quota errors in restricted browsing modes
      }

      form.reset();
      const consentCheckbox = form.querySelector('input[name="consent"]');
      if (consentCheckbox) consentCheckbox.checked = true;

      if (formId === "modal-enquiry-form") {
        closeAllModals();
      }

      const isBrochure =
        submission.purpose.toLowerCase().includes("brochure") ||
        String(data.get("context") || "").toLowerCase().includes("brochure");

      if (isBrochure && cfg.brand.brochurePdfUrl) {
        const dl = document.createElement("a");
        dl.href = cfg.brand.brochurePdfUrl;
        dl.download = "Eros-Sampoornam-3-Brochure.pdf";
        dl.target = "_blank";
        dl.rel = "noopener noreferrer";
        document.body.appendChild(dl);
        dl.click();
        dl.remove();
        showToast(
          `Thank you, ${name}! Your brochure download has started, and our advisor will assist you shortly.`
        );
      } else {
        showToast(
          `Thank you, ${name}! Your enquiry has been received. A Luxury Homes advisor will contact you shortly.`
        );
      }
    });
  }

  // ==========================================================================
  // FILTER TABS, NAVIGATION & SCROLL REVEAL
  // ==========================================================================
  function setupFilters() {
    document.querySelectorAll("[data-plan-filter]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-plan-filter]").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderFloorPlans(tab.getAttribute("data-plan-filter"));
      });
    });

    document.querySelectorAll("[data-gallery-filter]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-gallery-filter]").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderGallery(tab.getAttribute("data-gallery-filter"));
      });
    });
  }

  function setupNavigationAndScroll() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const nav = document.getElementById("primary-nav");

    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 30);
      },
      { passive: true }
    );

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      nav.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", () => {
          nav.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Active section highlighting
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    // Reveal animations
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const revObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach((el) => revObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // Setup map & amenity photo lightbox triggers
  function setupStaticLightboxTriggers() {
    const locMap = document.getElementById("location-map-img");
    if (locMap) {
      locMap.addEventListener("click", () =>
        openLightbox({
          kicker: "CONNECTIVITY & LOCATION MAP",
          title: "Noida & Greater Noida West Connectivity Map",
          src: locMap.src,
          caption: "Connectivity across NH-24, DND, FNG Corridor, Metro Line, Gaur City Mall & 130m Road.",
          enquireContext: "Location & Site Visit Enquiry"
        })
      );
    }

    document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
      el.addEventListener("click", () =>
        openLightbox({
          kicker: "AMENITIES & LIFESTYLE",
          title: el.getAttribute("data-lightbox-title") || "Amenity View",
          src: el.getAttribute("data-lightbox-src"),
          caption: el.getAttribute("data-lightbox-caption") || "",
          enquireContext: `Amenity View: ${el.getAttribute("data-lightbox-title") || "Project"}`
        })
      );
    });
  }

  // Initialize everything
  hydrateStaticBindings();
  renderProjects();
  renderOverview();
  renderFloorPlans("all");
  renderPriceList();
  renderGallery("All");
  renderLocationAdvantages();
  setupFilters();
  setupNavigationAndScroll();
  setupStaticLightboxTriggers();
  attachFormHandler("hero-enquiry-form");
  attachFormHandler("contact-enquiry-form");
  attachFormHandler("modal-enquiry-form");
})();
