// Steel & Ladder — Interactive Frontend Script (Home & All 15 Properties Catalog)

const modal = document.getElementById("propertyModal");
let activeModalImages = [];
let activeModalIndex = 0;

// Smooth, exact scroll-to-top handler (fixes any sticky-header or fragment offset)
document.querySelectorAll("[data-scroll-top]").forEach(el => {
  el.addEventListener("click", e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (history.replaceState) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  });
});

// Helper to parse user-entered custom budget strings like "50 lac", "1.5 cr", "80k", "12000000"
function parseCustomPKR(raw) {
  if (!raw) return null;
  const s = raw.toLowerCase().replace(/,/g, "").trim();
  const num = parseFloat(s.replace(/[^\d.]/g, ""));
  if (isNaN(num)) return null;
  if (s.includes("cr")) return num * 10000000;
  if (s.includes("lac") || s.includes("lakh")) return num * 100000;
  if (s.includes("k")) return num * 1000;
  return num;
}

function matchesBudget(item, budgetCode, customBudgetText) {
  if (!budgetCode || budgetCode === "all") return true;
  const p = item.numericPrice;

  if (budgetCode === "other") {
    const maxVal = parseCustomPKR(customBudgetText);
    if (!maxVal) return true;
    return p <= maxVal;
  }

  switch (budgetCode) {
    case "under50lac": return p <= 5000000;
    case "under1cr":   return p <= 10000000;
    case "1to2cr":     return p >= 10000000 && p <= 20000000;
    case "2to3cr":     return p >= 20000000 && p <= 30000000;
    case "3to6cr":     return p >= 30000000 && p <= 60000000;
    case "6to10cr":    return p >= 60000000 && p <= 100000000;
    case "under50k":   return p <= 50000;
    case "50to100k":   return p >= 50000 && p <= 100000;
    case "100to150k":  return p >= 100000 && p <= 150000;
    case "over150k":   return p > 150000;
    default:           return true;
  }
}

function escHTML(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Build Multi-Image Carousel Markup
function buildCarouselHTML(images, badgeHTML, extraClass = "") {
  const safeImages = Array.isArray(images) && images.length
    ? images
    : ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82"];
  const dots = safeImages
    .map((_, idx) => `<button type="button" class="c-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Photo ${idx + 1}"></button>`)
    .join("");
  const jsonAttr = JSON.stringify(safeImages).replace(/'/g, "&#39;");
  return `
    <div class="card-carousel ${extraClass}" data-images='${jsonAttr}' data-index="0">
      <div class="card-carousel-img" style="background-image:url('${escHTML(safeImages[0])}')"></div>
      ${badgeHTML}
      <span class="photo-badge">1 / ${safeImages.length}</span>
      <button type="button" class="carousel-arrow prev" aria-label="Previous photo">‹</button>
      <button type="button" class="carousel-arrow next" aria-label="Next photo">›</button>
      <div class="carousel-dots">${dots}</div>
    </div>
  `;
}

// Wire interactive multi-image carousels inside any container
function attachCardCarousels(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll(".card-carousel").forEach(carousel => {
    const imgs = JSON.parse(carousel.dataset.images || "[]");
    if (!imgs.length) return;
    const imgDiv = carousel.querySelector(".card-carousel-img");
    const badge = carousel.querySelector(".photo-badge");
    const dots = carousel.querySelectorAll(".c-dot");

    function goTo(newIdx) {
      const total = imgs.length;
      const idx = ((newIdx % total) + total) % total;
      carousel.dataset.index = String(idx);
      imgDiv.style.backgroundImage = `url('${imgs[idx]}')`;
      if (badge) badge.textContent = `${idx + 1} / ${total}`;
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    }

    carousel.querySelector(".carousel-arrow.prev")?.addEventListener("click", e => {
      e.stopPropagation();
      goTo(Number(carousel.dataset.index) - 1);
    });
    carousel.querySelector(".carousel-arrow.next")?.addEventListener("click", e => {
      e.stopPropagation();
      goTo(Number(carousel.dataset.index) + 1);
    });
    dots.forEach(dot => {
      dot.addEventListener("click", e => {
        e.stopPropagation();
        goTo(Number(dot.dataset.slide));
      });
    });
  });
}

// Render Property Cards into a target grid (maxCount = null shows all properties)
function renderPropertyCards(targetGrid, maxCount = null, filter = "all", extra = null, countLabelEl = null) {
  if (!targetGrid) return;
  const sourcePool = maxCount && maxCount > 0 ? listings.slice(0, maxCount) : listings;

  const filtered = sourcePool.filter(p => {
    const pCat = (p.category || "").toLowerCase();
    const pType = (p.type || "").toLowerCase();
    const pIntent = (p.intent || "buy").toLowerCase();
    const pStatus = (p.status || "").toLowerCase();

    let categoryOk = false;
    if (filter === "all") {
      categoryOk = true;
    } else if (filter === "ready") {
      categoryOk = (pCat.includes("ready") && pType !== "commercial" && pType !== "plot") ||
        (pIntent === "buy" && !pCat.includes("build") && !pCat.includes("construct") && pType !== "commercial" && pType !== "plot" && !pStatus.includes("construct"));
    } else if (filter === "villa") {
      categoryOk = pType.includes("villa") || pCat.includes("villa") ||
        (p.title || "").toLowerCase().includes("villa") ||
        (p.description || "").toLowerCase().includes("villa");
    } else if (filter === "building") {
      categoryOk = pCat.includes("build") || pCat.includes("construct") || pStatus.includes("construct");
    } else if (filter === "commercial") {
      categoryOk = pCat.includes("commercial") || pType.includes("commercial") || pType.includes("shop") || pType.includes("office");
    } else if (filter === "rent") {
      categoryOk = pIntent === "rent" || pCat.includes("rent") || pStatus === "rented";
    } else {
      categoryOk = pCat === filter;
    }
    if (!categoryOk) return false;

    if (!extra) return true;

    if (extra.intent && extra.intent !== "all" && pIntent !== extra.intent) return false;

    const locQuery = extra.location === "other" ? (extra.locationOther || "").trim() : extra.location;
    if (locQuery && locQuery !== "all") {
      if (!(p.location || "").toLowerCase().includes(locQuery.toLowerCase())) return false;
    }

    const typeQuery = extra.type === "other" ? (extra.typeOther || "").trim() : extra.type;
    if (typeQuery && typeQuery !== "all") {
      const hay = `${p.type} ${p.title} ${p.description}`.toLowerCase();
      if (!hay.includes(typeQuery.toLowerCase())) return false;
    }

    if (extra.budget && !matchesBudget(p, extra.budget, extra.budgetOther)) return false;

    return true;
  });

  if (countLabelEl) {
    countLabelEl.textContent = `SHOWING ${filtered.length} OF ${sourcePool.length} PROPERTIES`;
  }

  if (!filtered.length) {
    targetGrid.innerHTML = `
      <div class="no-results-box">
        <h3>Sorry, not available</h3>
        <p>We currently do not have a listed property matching your exact selection. Message us on WhatsApp and our Hyderabad team will arrange an option for you.</p>
        <a class="btn btn-whatsapp" href="https://wa.me/${activeWaNumber}?text=${encodeURIComponent("Assalam-o-Alaikum Steel & Ladder, I searched on your website and need assistance finding a match in Hyderabad.")}" target="_blank" rel="noopener">Chat on WhatsApp (0319-9304887) ↗</a>
      </div>
    `;
    return;
  }

  targetGrid.innerHTML = filtered.map(p => `
    <article class="property-card">
      ${buildCarouselHTML(p.images, `<span class="status">${escHTML(p.status)}</span>`)}
      <div class="property-card-body">
        <div class="property-meta">
          <span>${p.intent === "rent" ? "For Rent" : escHTML((p.type || "Property").toUpperCase())}</span>
          <span>SL / ${String(p.id).padStart(2, "0")}</span>
        </div>
        <h3>${escHTML(p.title)}</h3>
        <p class="property-location">⌖ ${escHTML(p.location)}</p>
        <div class="property-bottom">
          <div>
            <div class="property-price">${escHTML(p.price)}</div>
            <div class="property-area">${escHTML(p.area)}</div>
          </div>
          <button class="view-details" data-id="${p.id}">View Details ↗</button>
        </div>
      </div>
    </article>
  `).join("");

  attachCardCarousels(targetGrid);

  targetGrid.querySelectorAll(".view-details").forEach(btn =>
    btn.addEventListener("click", () => openPropertyModal(Number(btn.dataset.id)))
  );
}

// Modal Multi-Photo Gallery Controls
function setModalSlide(index) {
  if (!activeModalImages.length) return;
  const total = activeModalImages.length;
  activeModalIndex = ((index % total) + total) % total;
  document.getElementById("modalImage").style.backgroundImage = `url('${activeModalImages[activeModalIndex]}')`;
  document.getElementById("modalPhotoCount").textContent = `${activeModalIndex + 1} / ${total}`;
  document.querySelectorAll(".modal-thumb").forEach((t, i) => t.classList.toggle("active", i === activeModalIndex));
}

function populateModalGallery(images) {
  activeModalImages = images;
  activeModalIndex = 0;
  const thumbsEl = document.getElementById("modalThumbs");
  thumbsEl.innerHTML = images
    .map((img, i) => `<button type="button" class="modal-thumb ${i === 0 ? "active" : ""}" style="background-image:url('${img}')" data-thumb="${i}" aria-label="View photo ${i + 1}"></button>`)
    .join("");
  thumbsEl.querySelectorAll(".modal-thumb").forEach(btn => {
    btn.addEventListener("click", () => setModalSlide(Number(btn.dataset.thumb)));
  });
  setModalSlide(0);
}

document.getElementById("modalPrevImg")?.addEventListener("click", () => setModalSlide(activeModalIndex - 1));
document.getElementById("modalNextImg")?.addEventListener("click", () => setModalSlide(activeModalIndex + 1));

const enquiryModal = document.getElementById("enquiryModal");
const enqForm = document.getElementById("modalEnquiryForm");
const enqSelect = document.getElementById("enqSelectedOption");
let activeEnquiryKind = "construction";

function updateEnquiryWhatsappHref() {
  const waBtn = document.getElementById("enqWhatsappSend");
  if (!waBtn) return;
  const selectedText = enqSelect?.options[enqSelect.selectedIndex]?.textContent || "";
  const name = document.getElementById("enqName")?.value.trim() || "";
  const phone = document.getElementById("enqPhone")?.value.trim() || "";
  const email = document.getElementById("enqEmail")?.value.trim() || "";
  const wa = document.getElementById("enqWhatsapp")?.value.trim() || "";
  const budget = document.getElementById("enqBudget")?.value.trim() || "";
  const notes = document.getElementById("enqNotes")?.value.trim() || "";

  const lines = [
    `Assalam-o-Alaikum Steel & Ladder, I want to enquire about:`,
    `Option: ${selectedText}`,
    name ? `Name: ${name}` : "",
    phone ? `Contact: ${phone}` : "",
    email ? `Email: ${email}` : "",
    wa ? `WhatsApp: ${wa}` : "",
    budget ? `Budget: ${budget}` : "",
    notes ? `Notes: ${notes}` : "",
  ].filter(Boolean).join("\n");

  waBtn.href = `https://wa.me/${activeWaNumber}?text=${encodeURIComponent(lines)}`;
}

function openEnquiryModal(kind, selectedId) {
  if (!enquiryModal || !enqSelect) return;
  activeEnquiryKind = kind;

  const badge = document.getElementById("enqTypeBadge");
  const label = document.getElementById("enqSelectLabel");
  const statusEl = document.getElementById("enqStatus");
  if (statusEl) { statusEl.hidden = true; statusEl.textContent = ""; }

  enqSelect.innerHTML = "";
  if (kind === "construction") {
    if (badge) badge.textContent = "CONSTRUCTION PROJECT ENQUIRY";
    if (label) label.textContent = "Selected Construction Project";
    constructionPortfolio.forEach(item => {
      const opt = document.createElement("option");
      opt.value = String(item.id);
      opt.textContent = `${item.title} (${item.ctype} · ${item.location})`;
      if (String(item.id) === String(selectedId)) opt.selected = true;
      enqSelect.appendChild(opt);
    });
  } else {
    if (badge) badge.textContent = "PROPERTY ENQUIRY";
    if (label) label.textContent = "Selected Property";
    listings.forEach(item => {
      const opt = document.createElement("option");
      opt.value = String(item.id);
      opt.textContent = `${item.title} (${item.location} · ${item.price})`;
      if (String(item.id) === String(selectedId)) opt.selected = true;
      enqSelect.appendChild(opt);
    });
  }

  updateEnquiryWhatsappHref();
  enquiryModal.showModal();
}

document.getElementById("enqCloseBtn")?.addEventListener("click", () => enquiryModal?.close());
enquiryModal?.addEventListener("click", e => { if (e.target === enquiryModal) enquiryModal.close(); });
["enqSelectedOption", "enqName", "enqPhone", "enqEmail", "enqWhatsapp", "enqBudget", "enqNotes"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", updateEnquiryWhatsappHref);
  document.getElementById(id)?.addEventListener("change", updateEnquiryWhatsappHref);
});

enqForm?.addEventListener("submit", async e => {
  e.preventDefault();
  if (!enqForm.reportValidity()) return;

  const statusEl = document.getElementById("enqStatus");
  const submitBtn = document.getElementById("enqSubmitBtn");
  const selectedLabel = enqSelect?.options[enqSelect.selectedIndex]?.textContent || "Selected Option";
  const name = document.getElementById("enqName").value.trim();
  const phone = document.getElementById("enqPhone").value.trim();
  const email = document.getElementById("enqEmail").value.trim();
  const whatsapp = document.getElementById("enqWhatsapp").value.trim();
  const budget = document.getElementById("enqBudget").value.trim();
  const notes = document.getElementById("enqNotes").value.trim();

  const prefix = activeEnquiryKind === "construction" ? "Construction" : "Property";
  const interest = `${prefix}: ${selectedLabel}`.slice(0, 148);
  const fullMessage = [
    `Selected ${prefix}: ${selectedLabel}`,
    `WhatsApp No: ${whatsapp || phone}`,
    `Budget: ${budget}`,
    notes ? `Notes: ${notes}` : "",
  ].filter(Boolean).join("\n");

  const payload = new FormData();
  payload.append("name", name);
  payload.append("phone", phone);
  payload.append("email", email);
  payload.append("interest", interest);
  payload.append("message", fullMessage);

  statusEl.hidden = false;
  statusEl.textContent = "Submitting your enquiry...";
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await fetch("api/save-inquiry.php", { method: "POST", body: payload });
    const result = await res.json();
    if (!res.ok || !result.ok) throw new Error(result.message || "Could not save enquiry.");

    enqForm.reset();
    statusEl.hidden = true;
    enquiryModal.close();

    if (typeof Swal !== "undefined") {
      Swal.fire({
        icon: "success",
        title: "Enquiry Submitted!",
        text: `Thank you, ${name}! Your enquiry for "${selectedLabel}" has been saved. Our team will contact you shortly.`,
        confirmButtonText: "OK",
        confirmButtonColor: "#3E2723",
        background: "#FFFDF9",
        color: "#2E211E"
      });
    } else {
      alert(`Thank you, ${name}! Your enquiry for "${selectedLabel}" has been saved.`);
    }
  } catch (err) {
    statusEl.textContent = "Could not save right now. Please click 'Send via WhatsApp' above.";
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

function openPropertyModal(id) {
  const p = listings.find(x => x.id === id);
  if (!p || !modal) return;
  populateModalGallery(p.images);
  document.getElementById("modalStatus").textContent = `${p.intent.toUpperCase()} · ${p.status.toUpperCase()}`;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalLocation").textContent = "⌖ " + p.location;
  document.getElementById("modalPrice").textContent = p.price;
  document.getElementById("modalSpecs").innerHTML = `
    <div><span>LAND / AREA</span><strong>${escHTML(p.area)}</strong></div>
    <div><span>LAYOUT</span><strong>${escHTML(p.beds)}</strong></div>
    <div><span>FACILITIES</span><strong>${escHTML(p.baths)}</strong></div>
    <div><span>COVERED AREA</span><strong>${escHTML(p.size)}</strong></div>
    <div><span>PROPERTY TYPE</span><strong>${escHTML((p.type || "").toUpperCase())}</strong></div>
    <div><span>REFERENCE</span><strong>SL-${String(p.id).padStart(3, "0")}</strong></div>
  `;
  document.getElementById("modalDescription").textContent = p.description;
  document.getElementById("modalWhatsapp").href = `https://wa.me/${activeWaNumber}?text=${encodeURIComponent(`Assalam-o-Alaikum Steel & Ladder, I want details about ${p.title} (${p.location}) - ${p.price}.`)}`;

  const inquiryBtn = document.getElementById("modalInquiry");
  if (inquiryBtn) {
    inquiryBtn.onclick = e => {
      e.preventDefault();
      modal.close();
      openEnquiryModal("property", p.id);
    };
  }
  modal.showModal();
}

function openConstructionModal(cid) {
  const c = constructionPortfolio.find(x => x.id === cid);
  if (!c || !modal) return;
  populateModalGallery(c.images);
  document.getElementById("modalStatus").textContent = `CONSTRUCTION PROJECT · ${c.ctype.toUpperCase()}`;
  document.getElementById("modalTitle").textContent = c.title;
  document.getElementById("modalLocation").textContent = "⌖ " + c.location;
  document.getElementById("modalPrice").textContent = c.specs;
  document.getElementById("modalSpecs").innerHTML = `
    <div><span>CATEGORY</span><strong>${escHTML(c.ctype)}</strong></div>
    <div><span>LOCATION</span><strong>${escHTML(c.location)}</strong></div>
    <div><span>PHOTOS</span><strong>${c.images.length} Angles</strong></div>
  `;
  document.getElementById("modalDescription").textContent = c.summary;
  document.getElementById("modalWhatsapp").href = `https://wa.me/${activeWaNumber}?text=${encodeURIComponent(`Assalam-o-Alaikum Steel & Ladder, I saw your construction project "${c.title}" (${c.location}) and want a construction quote.`)}`;

  const inquiryBtn = document.getElementById("modalInquiry");
  if (inquiryBtn) {
    inquiryBtn.onclick = e => {
      e.preventDefault();
      modal.close();
      openEnquiryModal("construction", c.id);
    };
  }
  modal.showModal();
}

document.querySelector("#propertyModal .modal-close")?.addEventListener("click", () => modal.close());
modal?.addEventListener("click", e => { if (e.target === modal) modal.close(); });

// =========================================================================
// HOME PAGE INITIALIZATION (index.html)
// =========================================================================
const homeGrid = document.getElementById("propertyGrid");
if (homeGrid) {
  const intentSelect = document.getElementById("intent");
  const quickTypeSelect = document.getElementById("quickType");
  const quickTypeOther = document.getElementById("quickTypeOther");
  const quickLocationSelect = document.getElementById("quickLocation");
  const quickLocationOther = document.getElementById("quickLocationOther");
  const quickBudgetSelect = document.getElementById("quickBudget");
  const quickBudgetOther = document.getElementById("quickBudgetOther");

  function populateSearchControls(mode) {
    const cfg = SEARCH_OPTIONS[mode] || SEARCH_OPTIONS.buy;
    document.getElementById("typeLabel").textContent = cfg.typeLabel;
    document.getElementById("budgetLabel").textContent = cfg.budgetLabel;

    quickTypeSelect.innerHTML = cfg.types
      .map(opt => `<option value="${opt.value}">${opt.label}</option>`)
      .join("");

    quickBudgetSelect.innerHTML = cfg.budgets
      .map(opt => `<option value="${opt.value}">${opt.label}</option>`)
      .join("");

    quickTypeOther.classList.add("hidden");
    quickTypeOther.value = "";
    quickBudgetOther.classList.add("hidden");
    quickBudgetOther.value = "";
  }

  function attachOtherInput(selectEl, inputEl) {
    selectEl.addEventListener("change", () => {
      if (selectEl.value === "other") {
        inputEl.classList.remove("hidden");
        inputEl.focus();
      } else {
        inputEl.classList.add("hidden");
        inputEl.value = "";
      }
    });
  }

  attachOtherInput(quickTypeSelect, quickTypeOther);
  attachOtherInput(quickLocationSelect, quickLocationOther);
  attachOtherInput(quickBudgetSelect, quickBudgetOther);
  intentSelect.addEventListener("change", () => populateSearchControls(intentSelect.value));

  // Category filter buttons on Home (all properties)
  document.querySelectorAll(".filter").forEach(btn =>
    btn.addEventListener("click", () => {
      document.querySelector(".filter.active")?.classList.remove("active");
      btn.classList.add("active");
      renderPropertyCards(homeGrid, null, btn.dataset.filter);
    })
  );

  // Quick Search ("Find the Match")
  document.getElementById("quickSearch")?.addEventListener("submit", e => {
    e.preventDefault();
    const intent = intentSelect.value;
    const chosenType = quickTypeSelect.value;
    const customType = quickTypeOther.value;

    if (intent === "construct") {
      const typeLabel = chosenType === "other" ? customType.trim() : chosenType;
      const matchConstruct = constructionPortfolio.filter(c => {
        if (!typeLabel || typeLabel === "all") return true;
        return `${c.ctype} ${c.title} ${c.summary}`.toLowerCase().includes(typeLabel.toLowerCase());
      });
      renderConstructionPortfolio("all", matchConstruct);
      document.getElementById("construction").scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Search across all listings when user runs a targeted match search
    renderPropertyCards(homeGrid, null, "all", {
      intent,
      location: quickLocationSelect.value,
      locationOther: quickLocationOther.value,
      type: chosenType,
      typeOther: customType,
      budget: quickBudgetSelect.value,
      budgetOther: quickBudgetOther.value
    });

    document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === "all"));
    document.getElementById("properties").scrollIntoView({ behavior: "smooth" });
  });

  populateSearchControls("buy");
  renderPropertyCards(homeGrid, null, "all");
}

// Render "Our Construction Projects" Portfolio
const cGrid = document.getElementById("constructionPortfolioGrid");
function renderConstructionPortfolio(ctype = "all", customList = null) {
  if (!cGrid) return;
  const targetType = ctype.toLowerCase();
  const source = customList || constructionPortfolio.filter(c => {
    if (targetType === "all") return true;
    const ct = (c.ctype || "").toLowerCase();
    return ct === targetType || ct.includes(targetType) || targetType.includes(ct);
  });
  if (!source.length) {
    cGrid.innerHTML = `
      <div class="no-results-box">
        <h3>Sorry, not available</h3>
        <p>No matching construction project found in that category yet. Share your requirements below and our engineering team will assist you.</p>
      </div>
    `;
    return;
  }
  cGrid.innerHTML = source.map(c => `
    <article class="c-project-card">
      ${buildCarouselHTML(c.images, `<span class="c-project-badge">${escHTML(c.ctype)}</span>`, "c-project-carousel")}
      <div class="c-project-body">
        <h3>${escHTML(c.title)}</h3>
        <div class="c-project-loc">⌖ ${escHTML(c.location)}</div>
        <p>${escHTML(c.summary)}</p>
        <div class="c-project-meta">${escHTML(c.specs)}</div>
        <button type="button" class="view-details c-gallery-btn" data-cid="${escHTML(c.id)}">${c.images.length === 1 ? "View Project Details ↗" : `View All ${c.images.length} Photos ↗`}</button>
      </div>
    </article>
  `).join("");

  attachCardCarousels(cGrid);
  cGrid.querySelectorAll(".c-gallery-btn").forEach(btn =>
    btn.addEventListener("click", () => openConstructionModal(btn.dataset.cid))
  );
}

if (cGrid) {
  document.querySelectorAll(".c-filter").forEach(btn =>
    btn.addEventListener("click", () => {
      document.querySelector(".c-filter.active")?.classList.remove("active");
      btn.classList.add("active");
      renderConstructionPortfolio(btn.dataset.ctype);
    })
  );
  renderConstructionPortfolio();
}

// Construction Feedback / Apni Rae Form - save to MySQL through PHP
document.getElementById("constructionFeedbackForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const form=e.currentTarget;
  const payload=new URLSearchParams({name:document.getElementById("cfName").value.trim(),phone:document.getElementById("cfPhone").value.trim(),category:document.getElementById("cfCategory").value,message:document.getElementById("cfMessage").value.trim()});
  const status=document.getElementById("cfStatus"); status.textContent="Sending...";
  try { const res=await fetch("api/save-feedback.php",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:payload}); const result=await res.json(); if(!res.ok||!result.ok) throw new Error(result.message||"Could not save feedback."); status.textContent="Your feedback has been received."; form.reset(); }
  catch(err){status.textContent="Could not save. Please try again or contact us on WhatsApp.";}
});

let activeWaNumber = typeof WA_NUMBER !== "undefined" ? WA_NUMBER : "923199304887";
let estConfig = { grey: 2250, complete: 4750, mult: 8.5 };
let dbConstructionRates = [];
let refreshEstimateUI = null;
let applyRatesToEstimatorFn = null;
let activeQuotes = [
  { text: "They made a complicated process feel considered and clear. The communication and attention to detail gave us confidence at every step.", name: "Ahmed Khan", detail: "Residential project · Qasimabad, Hyderabad", initials: "AK" },
  { text: "From grey structure to final finishing on Wadhu Wah Road, their engineering team maintained strict quality and transparent billing.", name: "Dr. Farhan Siddiqui", detail: "Turnkey house build · Hyderabad", initials: "FS" },
  { text: "Honest property advisory in Hyderabad with clear documentation and zero hidden surprises.", name: "Kamran Memon", detail: "Commercial investment · Auto Bhan Road", initials: "KM" }
];
let refreshQuotesUI = null;

// Construction Cost Estimator
const plotSelect = document.getElementById("plotSize");
if (plotSelect) {
  const buildTypeSel = document.getElementById("buildType");
  const floorsSel = document.getElementById("floors");

  const formatPKR = n =>
    n >= 10000000
      ? `${(n / 10000000).toFixed(2)} Crore`
      : `${(n / 100000).toFixed(1)} Lac`;

  function syncTypeAndGroundsFromPlot(preserveType = true) {
    if (!dbConstructionRates.length) return;
    const chosenPlot = plotSelect.value;
    const plotRows = dbConstructionRates.filter(r => r.plot_size === chosenPlot);
    const types = [...new Set(plotRows.map(r => r.construction_type))];
    const prevType = buildTypeSel.value;

    buildTypeSel.innerHTML = "";
    types.forEach(tp => {
      const opt = document.createElement("option");
      opt.value = tp;
      opt.textContent = tp;
      if (preserveType && tp === prevType) opt.selected = true;
      buildTypeSel.appendChild(opt);
    });
    syncGroundDropdownFromRates();
  }

  function syncGroundDropdownFromRates() {
    if (!dbConstructionRates.length) return;
    const chosenPlot = plotSelect.value;
    const chosenType = buildTypeSel.value;
    const prevGround = floorsSel.value;

    const matching = dbConstructionRates.filter(
      r => r.plot_size === chosenPlot && r.construction_type === chosenType
    );

    floorsSel.innerHTML = "";
    matching.forEach(r => {
      const opt = document.createElement("option");
      opt.value = String(r.id);
      opt.textContent = `${r.ground_label} (${r.grounds_count} ground${r.grounds_count > 1 ? "s" : ""})`;
      if (String(r.id) === prevGround) opt.selected = true;
      floorsSel.appendChild(opt);
    });
  }

  function applyRatesToEstimator(ratesList) {
    dbConstructionRates = Array.isArray(ratesList) ? ratesList : [];
    if (!dbConstructionRates.length) {
      updateEstimate();
      return;
    }

    const prevPlot = plotSelect.value;
    const plots = [...new Set(dbConstructionRates.map(r => r.plot_size))];
    plotSelect.innerHTML = "";
    plots.forEach(pl => {
      const opt = document.createElement("option");
      opt.value = pl;
      opt.textContent = pl;
      if (pl === prevPlot || (!plots.includes(prevPlot) && pl.includes("240"))) opt.selected = true;
      plotSelect.appendChild(opt);
    });

    syncTypeAndGroundsFromPlot(true);
    updateEstimate();
  }

  let activeEstimateSummary = {
    plot_size: "",
    construction_type: "",
    ground_label: "",
    grounds_count: 1,
    per_ground_price: 0,
    total_price: 0,
    covered_area: "",
    display_total: ""
  };

  function updateEstimate() {
    if (dbConstructionRates.length) {
      const chosenRate = dbConstructionRates.find(r => String(r.id) === String(floorsSel.value))
        || dbConstructionRates.find(r => r.plot_size === plotSelect.value && r.construction_type === buildTypeSel.value)
        || dbConstructionRates[0];

      if (chosenRate) {
        const total = Number(chosenRate.total_price || (chosenRate.grounds_count * chosenRate.per_ground_price));
        const perGround = Number(chosenRate.per_ground_price || 0);
        const totalText = `PKR ${formatPKR(total)}`;
        const perGroundText = `PKR ${formatPKR(perGround)}`;

        activeEstimateSummary = {
          plot_size: chosenRate.plot_size,
          construction_type: chosenRate.construction_type,
          ground_label: chosenRate.ground_label,
          grounds_count: Number(chosenRate.grounds_count || 1),
          per_ground_price: perGround,
          total_price: total,
          covered_area: chosenRate.covered_area || "",
          display_total: totalText
        };

        const estHeading = document.querySelector(".estimate-result > span");
        if (estHeading) estHeading.textContent = `${chosenRate.construction_type.toUpperCase()} · ${chosenRate.ground_label.toUpperCase()}`;

        document.getElementById("estimateValue").textContent = totalText;
        document.getElementById("estimateArea").textContent =
          `Per ground: ${perGroundText} × ${chosenRate.grounds_count} ground(s)` +
          (chosenRate.covered_area ? ` · Covered area: ${chosenRate.covered_area}` : "");
        return;
      }
    }

    const plot = Number(plotSelect.value);
    const floors = Number(floorsSel.value);
    const type = buildTypeSel.value;

    const covered = Math.round(plot * estConfig.mult * floors);
    const cost = covered * (estConfig[type] || estConfig.complete);
    const low = cost * 0.92;
    const high = cost * 1.08;

    const rangeText = `PKR ${formatPKR(low)} – ${formatPKR(high)}`;
    const typeName = type === "grey" ? "Grey Structure" : "Complete House";
    const gLabel = floors === 1 ? "Ground Only" : `Ground + ${floors - 1}`;

    activeEstimateSummary = {
      plot_size: `${plot} sq. yds`,
      construction_type: typeName,
      ground_label: gLabel,
      grounds_count: floors,
      per_ground_price: Math.round(cost / Math.max(1, floors)),
      total_price: Math.round(cost),
      covered_area: `${covered.toLocaleString("en-PK")} sq. ft.`,
      display_total: rangeText
    };

    document.getElementById("estimateValue").textContent = rangeText;
    document.getElementById("estimateArea").textContent = `Approx. covered area: ${covered.toLocaleString("en-PK")} sq. ft.`;
  }

  refreshEstimateUI = updateEstimate;
  applyRatesToEstimatorFn = applyRatesToEstimator;
  plotSelect.addEventListener("change", () => { syncTypeAndGroundsFromPlot(true); updateEstimate(); });
  buildTypeSel.addEventListener("change", () => { syncGroundDropdownFromRates(); updateEstimate(); });
  floorsSel.addEventListener("change", updateEstimate);
  updateEstimate();

  document.getElementById("estimatorForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const name = document.getElementById("estName").value.trim();
    const email = document.getElementById("estEmail").value.trim();
    const phone = document.getElementById("estPhone").value.trim();
    const statusEl = document.getElementById("estStatus");
    const submitBtn = document.getElementById("estimatorQuoteLink");

    if (statusEl) statusEl.hidden = true;
    if (submitBtn) submitBtn.disabled = true;

    const fd = new FormData();
    fd.append("name", name);
    fd.append("email", email);
    fd.append("phone", phone);
    fd.append("plot_size", activeEstimateSummary.plot_size);
    fd.append("construction_type", activeEstimateSummary.construction_type);
    fd.append("ground_label", activeEstimateSummary.ground_label);
    fd.append("grounds_count", String(activeEstimateSummary.grounds_count));
    fd.append("per_ground_price", String(activeEstimateSummary.per_ground_price));
    fd.append("total_price", String(activeEstimateSummary.total_price));
    fd.append("covered_area", activeEstimateSummary.covered_area);

    try {
      const res = await fetch("api/save-quote.php", { method: "POST", body: fd });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error(result.message || "Could not save quote request.");

      document.getElementById("estName").value = "";
      document.getElementById("estEmail").value = "";
      document.getElementById("estPhone").value = "";

      if (typeof Swal !== "undefined") {
        Swal.fire({
          icon: "success",
          title: "Quote Request Submitted!",
          text: `Thank you, ${name}! Your estimate (${activeEstimateSummary.plot_size} · ${activeEstimateSummary.construction_type} · ${activeEstimateSummary.ground_label} — ${activeEstimateSummary.display_total}) has been saved.`,
          confirmButtonText: "OK",
          confirmButtonColor: "#3E2723",
          background: "#FFFDF9",
          color: "#2E211E"
        });
      } else if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = "Your construction quote request has been saved.";
      }
    } catch (err) {
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = err.message || "Could not save quote request. Please try again.";
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

// Consultation Contact Form - save contact query to MySQL through PHP
document.getElementById("contactForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  const success = document.getElementById("formSuccess");
  const submitBtn = form.querySelector('button[type="submit"]');
  if (success) success.hidden = true;
  if (submitBtn) submitBtn.disabled = true;

  try {
    const customerName = form.querySelector('[name="name"]')?.value.trim() || "Client";
    const res = await fetch("api/save-contact.php", { method: "POST", body: new FormData(form) });
    const result = await res.json();
    if (!res.ok || !result.ok) throw new Error(result.message || "Could not save contact query.");
    form.reset();

    if (typeof Swal !== "undefined") {
      Swal.fire({
        icon: "success",
        title: "Message Received!",
        text: `Thank you, ${customerName}! Your contact query has been saved. Our Hyderabad team will reach out to you soon.`,
        confirmButtonText: "OK",
        confirmButtonColor: "#3E2723",
        background: "#FFFDF9",
        color: "#2E211E"
      });
    } else if (success) {
      success.hidden = false;
      success.textContent = "Thank you. Your enquiry has been saved.";
    }
  } catch (err) {
    if (success) {
      success.hidden = false;
      success.textContent = "Sorry, your enquiry could not be saved. Please contact us on WhatsApp.";
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

// Testimonials
const prevQuoteBtn = document.getElementById("prevQuote");
if (prevQuoteBtn) {
  let quoteIndex = 0;
  function showQuote() {
    const q = activeQuotes[quoteIndex] || activeQuotes[0];
    if (!q) return;
    document.querySelector(".quote-card blockquote").textContent = q.text;
    document.querySelector(".quote-author strong").textContent = q.name;
    document.querySelector(".quote-author small").textContent = q.detail;
    document.querySelector(".avatar").textContent = q.initials;
    document.querySelector(".quote-controls > span").innerHTML = `0${quoteIndex + 1} <i>/ 0${activeQuotes.length}</i>`;
  }
  refreshQuotesUI = showQuote;
  prevQuoteBtn.addEventListener("click", () => { quoteIndex = (quoteIndex + activeQuotes.length - 1) % activeQuotes.length; showQuote(); });
  document.getElementById("nextQuote").addEventListener("click", () => { quoteIndex = (quoteIndex + 1) % activeQuotes.length; showQuote(); });
}

// =========================================================================
// ALL 15 PROPERTIES CATALOG PAGE INITIALIZATION (properties.html)
// =========================================================================
const allGrid = document.getElementById("allPropertiesGrid");
if (allGrid) {
  const catIntent = document.getElementById("catIntent");
  const catType = document.getElementById("catType");
  const catLocation = document.getElementById("catLocation");
  const countLabel = document.getElementById("catalogCountLabel");
  let activeChip = "all";

  function applyCatalogFilters() {
    renderPropertyCards(
      allGrid,
      null,
      activeChip,
      {
        intent: catIntent.value,
        type: catType.value,
        location: catLocation.value
      },
      countLabel
    );
  }

  [catIntent, catType, catLocation].forEach(sel => sel.addEventListener("change", applyCatalogFilters));

  document.querySelectorAll(".filter").forEach(btn =>
    btn.addEventListener("click", () => {
      document.querySelector(".filter.active")?.classList.remove("active");
      btn.classList.add("active");
      activeChip = btn.dataset.filter;
      applyCatalogFilters();
    })
  );

  document.getElementById("catResetBtn")?.addEventListener("click", () => {
    catIntent.value = "all";
    catType.value = "all";
    catLocation.value = "all";
    activeChip = "all";
    document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === "all"));
    applyCatalogFilters();
  });

  applyCatalogFilters();
}

// Mobile Menu
const menu = document.querySelector(".menu-toggle"), links = document.querySelector(".nav-links");
menu?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
links?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));

// WhatsApp Redirect Wiring (03199304887)
const waMessage = encodeURIComponent("Assalam-o-Alaikum Steel & Ladder, I would like to enquire about your services.");
function applyWhatsAppNumber(num) {
  activeWaNumber = (num || "923199304887").replace(/[^\d]/g, "") || "923199304887";
  document.querySelectorAll(".whatsapp-float, .whatsapp-link").forEach(a => {
    a.href = `https://wa.me/${activeWaNumber}?text=${waMessage}`;
    a.target = "_blank";
    a.rel = "noopener";
  });
}
applyWhatsAppNumber(activeWaNumber);

// Set Footer Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// =========================================================================
// LIVE ADMIN CMS HYDRATION (api/site-data.php)
// =========================================================================
(async function hydrateSiteFromAdmin() {
  try {
    const res = await fetch("api/site-data.php", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !data.ok) return;

    const s = data.settings || {};

    const setText = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val !== undefined && val !== "") el.textContent = val;
    };
    const setHeadingTwoLines = (sel, line1, line2) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.innerHTML = "";
      el.appendChild(document.createTextNode(line1 || ""));
      el.appendChild(document.createElement("br"));
      const em = document.createElement("i");
      em.textContent = line2 || "";
      el.appendChild(em);
    };
    const toggleSection = (sel, flag) => {
      document.querySelectorAll(sel).forEach(el => {
        el.style.display = flag === "0" ? "none" : "";
      });
    };

    // 1. Header, Navbar, Brand & Footer
    if (s.logo_path) {
      document.querySelectorAll(".brand-logo-img").forEach(img => img.setAttribute("src", s.logo_path));
    }

    const isCatalogPage = Boolean(allGrid);
    const navLinksWrap = document.querySelector(".site-header .nav-links");
    if (navLinksWrap && s.nav_items) {
      const existingCta = navLinksWrap.querySelector(".nav-cta");
      const parsedLinks = s.nav_items
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
          const parts = line.split("|");
          return {
            label: (parts[0] || "").trim(),
            href: (parts.slice(1).join("|") || "#").trim()
          };
        })
        .filter(item => item.label);

      if (parsedLinks.length) {
        navLinksWrap.innerHTML = "";
        if (s.show_navbar_links !== "0") {
          parsedLinks.forEach(item => {
            const a = document.createElement("a");
            let href = item.href;
            if (isCatalogPage && href.startsWith("#")) {
              href = "index.html" + href;
            }
            a.href = href;
            a.textContent = item.label;
            if (isCatalogPage && item.href === "properties.html") {
              a.classList.add("active-nav");
            }
            a.addEventListener("click", () => {
              navLinksWrap.classList.remove("open");
              menu?.setAttribute("aria-expanded", "false");
            });
            navLinksWrap.appendChild(a);
          });
        }
        if (existingCta) {
          if (s.nav_cta_text) existingCta.innerHTML = `${s.nav_cta_text} <span>↗</span>`;
          if (s.nav_cta_link) {
            let ctaHref = s.nav_cta_link;
            if (isCatalogPage && ctaHref.startsWith("#")) ctaHref = "index.html" + ctaHref;
            existingCta.setAttribute("href", ctaHref);
          }
          navLinksWrap.appendChild(existingCta);
        }
      }
    }

    if (s.brand_name || s.brand_subtitle) {
      document.querySelectorAll(".brand-name").forEach(el => {
        const name = s.brand_name || "STEEL & LADDER";
        const sub = s.brand_subtitle || "REAL ESTATE · CONSTRUCTION";
        el.innerHTML = "";
        if (name.includes("&")) {
          const parts = name.split("&");
          el.appendChild(document.createTextNode(parts[0]));
          const amp = document.createElement("span");
          amp.textContent = "&";
          el.appendChild(amp);
          el.appendChild(document.createTextNode(parts.slice(1).join("&")));
        } else {
          el.appendChild(document.createTextNode(name));
        }
        const small = document.createElement("small");
        small.textContent = sub;
        el.appendChild(small);
      });
    }

    if (s.whatsapp_number) {
      applyWhatsAppNumber(s.whatsapp_number);
      const wpSpan = document.querySelector(".footer-wp-btn span");
      if (wpSpan && s.phone_display) wpSpan.textContent = `WhatsApp Us: ${s.phone_display}`;
      const modalWp = document.getElementById("modalWhatsapp");
      if (modalWp && s.phone_display) modalWp.innerHTML = `WhatsApp ${s.phone_display} <span>↗</span>`;
    }

    setText(".footer-tagline", s.footer_tagline);
    const contactItems = document.querySelectorAll(".footer-contact-list li .f-val");
    if (contactItems.length >= 4) {
      if (s.office_address) contactItems[0].textContent = s.office_address;
      if (s.phone_display) {
        contactItems[1].textContent = s.phone_display;
        if (s.phone_href) contactItems[1].setAttribute("href", `tel:${s.phone_href}`);
      }
      if (s.email_address) {
        contactItems[2].textContent = s.email_address;
        contactItems[2].setAttribute("href", `mailto:${s.email_address}`);
      }
      if (s.office_timings) contactItems[3].textContent = s.office_timings;
    }

    setText(".footer-map-head span", s.map_label);
    if (s.map_link) {
      document.querySelectorAll(".footer-map-head a, .mini-google-map").forEach(a => a.setAttribute("href", s.map_link));
    }
    if (s.map_coords) {
      const iframe = document.querySelector(".mini-google-map iframe");
      if (iframe) iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(s.map_coords)}&t=&z=17&ie=UTF8&iwloc=&output=embed`;
    }

    const footerBottom = document.querySelector(".footer-bottom");
    if (footerBottom) {
      const spans = footerBottom.querySelectorAll(":scope > span");
      if (spans[0] && s.footer_copyright) {
        spans[0].innerHTML = `© <span id="year">${new Date().getFullYear()}</span> `;
        spans[0].appendChild(document.createTextNode(s.footer_copyright));
      }
      if (spans[1] && s.footer_mid_text) spans[1].textContent = s.footer_mid_text;
      if (spans[2] && s.footer_right_text) spans[2].textContent = s.footer_right_text;
    }

    // 2. Hero & Metrics
    if (s.hero_bg_image) {
      const heroImgEl = document.querySelector(".hero-image");
      if (heroImgEl) heroImgEl.style.backgroundImage = `url('${s.hero_bg_image}')`;
    }
    setText(".hero-content .eyebrow", s.hero_eyebrow);
    if (s.hero_title_1 || s.hero_title_2) setHeadingTwoLines(".hero-content h1", s.hero_title_1, s.hero_title_2);
    setText(".hero-copy", s.hero_copy);
    const heroBtn = document.querySelector(".hero-actions .btn");
    if (heroBtn && s.hero_btn_primary) heroBtn.innerHTML = `${s.hero_btn_primary} <span>↗</span>`;
    const heroLink = document.querySelector(".hero-actions .text-link");
    if (heroLink && s.hero_btn_second) heroLink.innerHTML = `${s.hero_btn_second} <span>→</span>`;
    const heroIdxSpans = document.querySelectorAll(".hero-index span");
    if (heroIdxSpans.length >= 3 && s.hero_badge_text) heroIdxSpans[2].textContent = s.hero_badge_text;

    const metricDivs = document.querySelectorAll(".metric-grid > div");
    for (let i = 1; i <= 4; i++) {
      const box = metricDivs[i - 1];
      if (!box) continue;
      const strong = box.querySelector("strong");
      const p = box.querySelector("p");
      if (strong && s[`metric_${i}_val`] !== undefined) {
        strong.innerHTML = "";
        strong.appendChild(document.createTextNode(s[`metric_${i}_val`]));
        if (s[`metric_${i}_suf`]) {
          const sp = document.createElement("span");
          sp.textContent = s[`metric_${i}_suf`];
          strong.appendChild(sp);
        }
      }
      if (p && s[`metric_${i}_label`]) p.textContent = s[`metric_${i}_label`];
    }

    // 3. About, Why Us & Portfolio Headings
    setText("#about .section-heading .eyebrow", s.about_eyebrow);
    if (s.about_title_1 || s.about_title_2) setHeadingTwoLines("#about .section-heading h2", s.about_title_1, s.about_title_2);
    setText("#about .section-heading .section-intro", s.about_intro);

    const applyDivisionCard = (selector, prefix) => {
      const card = document.querySelector(selector);
      if (!card) return;
      const photo = card.querySelector(".division-photo");
      if (photo && s[`${prefix}_image`]) {
        photo.style.backgroundImage = `url('${s[`${prefix}_image`]}')`;
      }
      const ov = card.querySelector(".overline");
      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");
      const ul = card.querySelector("ul");
      if (ov && s[`${prefix}_overline`]) ov.textContent = s[`${prefix}_overline`];
      if (h3 && s[`${prefix}_title`]) {
        const lines = s[`${prefix}_title`].split(/\r?\n/);
        h3.innerHTML = "";
        lines.forEach((ln, idx) => {
          if (idx > 0) h3.appendChild(document.createElement("br"));
          h3.appendChild(document.createTextNode(ln));
        });
      }
      if (p && s[`${prefix}_desc`]) p.textContent = s[`${prefix}_desc`];
      if (ul && s[`${prefix}_bullets`]) {
        const items = s[`${prefix}_bullets`].split(/\r?\n/).map(x => x.trim()).filter(Boolean);
        if (items.length) {
          ul.innerHTML = "";
          items.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            ul.appendChild(li);
          });
        }
      }
    };
    applyDivisionCard(".division-card.realty", "realty");
    applyDivisionCard(".division-card.build", "build");

    setText(".why-section .eyebrow", s.why_eyebrow);
    if (s.why_title_1 || s.why_title_2) setHeadingTwoLines(".why-section h2", s.why_title_1, s.why_title_2);
    const benefitCards = document.querySelectorAll(".benefit-grid article");
    for (let w = 1; w <= 4; w++) {
      const card = benefitCards[w - 1];
      if (!card) continue;
      const h3 = card.querySelector("h3");
      const p = card.querySelector("p");
      if (h3 && s[`why_${w}_title`]) h3.textContent = s[`why_${w}_title`];
      if (p && s[`why_${w}_desc`]) p.textContent = s[`why_${w}_desc`];
    }

    if (homeGrid) {
      setText("#properties .section-top .eyebrow", s.prop_eyebrow);
      if (s.prop_title_1 || s.prop_title_2) setHeadingTwoLines("#properties .section-top h2", s.prop_title_1, s.prop_title_2);
      setText("#properties .section-top .section-intro", s.prop_intro);
      const propBtn = document.querySelector("#properties .show-more-btn");
      if (propBtn && s.prop_btn_text) propBtn.innerHTML = `${s.prop_btn_text} <span>→</span>`;
      setText("#properties .demo-note", s.prop_note);
    }

    if (isCatalogPage) {
      setText(".catalog-hero .eyebrow", s.catalog_eyebrow);
      if (s.catalog_title_1 || s.catalog_title_2) setHeadingTwoLines(".catalog-hero h1", s.catalog_title_1, s.catalog_title_2);
      setText(".catalog-hero-copy", s.catalog_copy);
    }

    setText("#construction .section-top .eyebrow", s.const_eyebrow);
    if (s.const_title_1 || s.const_title_2) setHeadingTwoLines("#construction .section-top h2", s.const_title_1, s.const_title_2);
    setText("#construction .section-top .section-intro", s.const_intro);

    setText(".cf-copy .eyebrow", s.cf_eyebrow);
    if (s.cf_title_1 || s.cf_title_2) setHeadingTwoLines(".cf-copy h3", s.cf_title_1, s.cf_title_2);
    setText(".cf-copy > p:not(.eyebrow)", s.cf_desc);

    setText("#contact .contact-copy .eyebrow", s.contact_eyebrow);
    if (s.contact_title_1 || s.contact_title_2) setHeadingTwoLines("#contact .contact-copy h2", s.contact_title_1, s.contact_title_2);
    setText("#contact .contact-copy > p:not(.eyebrow)", s.contact_intro);

    const cSteps = document.querySelectorAll(".consultation-steps .c-step");
    for (let c = 1; c <= 3; c++) {
      const step = cSteps[c - 1];
      if (!step) continue;
      const stTitle = step.querySelector("strong");
      const stDesc = step.querySelector("p");
      if (stTitle && s[`contact_step_${c}_title`]) stTitle.textContent = s[`contact_step_${c}_title`];
      if (stDesc && s[`contact_step_${c}_desc`]) stDesc.textContent = s[`contact_step_${c}_desc`];
    }
    setText(".form-heading span", s.contact_form_kicker);
    setText(".form-heading h3", s.contact_form_heading);

    // 4. Estimator & Testimonials
    setText("#estimator .estimator-copy .eyebrow", s.est_eyebrow);
    if (s.est_title_1 || s.est_title_2) setHeadingTwoLines("#estimator .estimator-copy h2", s.est_title_1, s.est_title_2);
    setText("#estimator .estimator-copy > p:not(.eyebrow)", s.est_desc);
    setText("#estimator .estimator-note p", s.est_note);

    if (Number(s.est_rate_grey) > 0) estConfig.grey = Number(s.est_rate_grey);
    if (Number(s.est_rate_complete) > 0) estConfig.complete = Number(s.est_rate_complete);
    if (Number(s.est_area_mult) > 0) estConfig.mult = Number(s.est_area_mult);
    if (applyRatesToEstimatorFn && Array.isArray(data.rates)) {
      applyRatesToEstimatorFn(data.rates);
    } else if (refreshEstimateUI) {
      refreshEstimateUI();
    }

    setText(".testimonial-section .eyebrow", s.test_eyebrow);
    if (s.test_title_1 || s.test_title_2) setHeadingTwoLines(".testimonial-section h2", s.test_title_1, s.test_title_2);
    setText(".testimonial-disclaimer", s.test_disclaimer);

    const loadedQuotes = [1, 2, 3].map(i => ({
      text: s[`quote_${i}_text`] || activeQuotes[i - 1].text,
      name: s[`quote_${i}_name`] || activeQuotes[i - 1].name,
      detail: s[`quote_${i}_detail`] || activeQuotes[i - 1].detail,
      initials: s[`quote_${i}_initials`] || activeQuotes[i - 1].initials,
    }));
    activeQuotes.splice(0, activeQuotes.length, ...loadedQuotes);
    if (refreshQuotesUI) refreshQuotesUI();

    // 5. Complete Component Visibility Toggles (Header, Navbar, Sections, Footer)
    toggleSection(".site-header", s.show_header);
    toggleSection(".site-header .nav-cta", s.show_nav_cta);
    toggleSection(".hero", s.show_hero);
    toggleSection("#quickSearch", s.show_quick_search);
    toggleSection(".metrics", s.show_metrics);
    toggleSection("#about", s.show_about);
    toggleSection("#properties", s.show_properties);
    toggleSection(".properties-section .filters", s.show_property_filters);
    toggleSection("#construction", s.show_construction);
    toggleSection(".construction-feedback-box", s.show_feedback_form);
    toggleSection("#estimator", s.show_estimator);
    toggleSection(".why-section", s.show_why);
    toggleSection(".testimonial-section", s.show_testimonials);
    toggleSection("#contact", s.show_contact);
    toggleSection(".consultation-steps", s.show_contact_steps);
    toggleSection("#contactForm", s.show_contact_form);
    toggleSection(".footer", s.show_footer);
    toggleSection(".footer-map-card", s.show_footer_map);
    toggleSection(".footer-wp-box", s.show_footer_whatsapp);
    toggleSection(".footer-bottom", s.show_footer_bottom);
    toggleSection(".whatsapp-float", s.show_whatsapp);
    toggleSection(".catalog-filter-bar", s.show_catalog_filters);

    // 6. Properties & Construction Projects Data Sync (All DB records shown on website)
    const mode = s.data_source_mode || "auto";
    if (mode !== "demo") {
      const dbProps = Array.isArray(data.properties) ? data.properties : [];
      if (mode === "combined") {
        const demoProps = listings.map(d => ({ ...d, id: 100000 + Number(d.id) }));
        listings.splice(0, listings.length, ...dbProps, ...demoProps);
      } else if (mode === "database" || dbProps.length > 0) {
        listings.splice(0, listings.length, ...dbProps);
      }

      if (homeGrid) {
        const activeFilter = document.querySelector(".filter.active")?.dataset.filter || "all";
        renderPropertyCards(homeGrid, null, activeFilter);
      }
      if (allGrid) {
        const activeFilter = document.querySelector(".filter.active")?.dataset.filter || "all";
        renderPropertyCards(allGrid, null, activeFilter, {
          intent: document.getElementById("catIntent")?.value || "all",
          type: document.getElementById("catType")?.value || "all",
          location: document.getElementById("catLocation")?.value || "all"
        }, document.getElementById("catalogCountLabel"));
      }

      const dbProjs = Array.isArray(data.projects) ? data.projects : [];
      if (mode === "combined") {
        constructionPortfolio.splice(0, constructionPortfolio.length, ...dbProjs, ...constructionPortfolio);
      } else if (mode === "database" || dbProjs.length > 0) {
        constructionPortfolio.splice(0, constructionPortfolio.length, ...dbProjs);
      }

      if (cGrid) {
        const tabsWrap = document.querySelector(".construction-tabs");
        if (tabsWrap) {
          const baseTabs = ["House", "Villa", "Flat", "Shops"];
          const existingLower = new Set(baseTabs.map(t => t.toLowerCase()));
          const extraCats = [];
          constructionPortfolio.forEach(item => {
            const cat = (item.ctype || "").trim();
            if (cat && !existingLower.has(cat.toLowerCase()) && !extraCats.some(e => e.toLowerCase() === cat.toLowerCase())) {
              extraCats.push(cat);
            }
          });
          const activeCtype = document.querySelector(".c-filter.active")?.dataset.ctype || "all";
          const allTabCats = [...baseTabs, ...extraCats];
          tabsWrap.innerHTML = `<button class="c-filter ${activeCtype === "all" ? "active" : ""}" data-ctype="all">All Builds</button>` +
            allTabCats.map(cat => `<button class="c-filter ${activeCtype.toLowerCase() === cat.toLowerCase() ? "active" : ""}" data-ctype="${escHTML(cat)}">${escHTML(cat)}</button>`).join("");
          tabsWrap.querySelectorAll(".c-filter").forEach(btn =>
            btn.addEventListener("click", () => {
              tabsWrap.querySelector(".c-filter.active")?.classList.remove("active");
              btn.classList.add("active");
              renderConstructionPortfolio(btn.dataset.ctype);
            })
          );
        }
        const activeCtype = document.querySelector(".c-filter.active")?.dataset.ctype || "all";
        renderConstructionPortfolio(activeCtype);
      }
    }
  } catch (err) {
    // Fallback cleanly to static data.js + HTML when running without PHP/MySQL
  }
})();
