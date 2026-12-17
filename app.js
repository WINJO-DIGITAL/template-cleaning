/* BrightCoast Cleaning template: renders content from site-config.js and runs the estimator. */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var get = function (path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  };

  /* ---------- Icons (inline SVG, no external images) ---------- */
  var P = {
    shield: '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3zm-1.2 13.6-3.3-3.3 1.4-1.4 1.9 1.9 4.3-4.3 1.4 1.4-5.7 5.7z"/>',
    leaf: '<path d="M17 8C8 10 5.9 16.2 5.2 21H3.5C4 15 7 6 20 4c0 0 1 10-6 14-2.5 1.5-5 1.5-6.5 1 .8-3 3-6.5 7.5-8.5-3.5 1-6.4 3-8.3 5.6C8 12 11 8.5 17 8z"/>',
    person: '<path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5z"/>',
    refresh: '<path d="M12 5V2L7 6l5 4V7a5 5 0 0 1 5 5 5 5 0 0 1-.6 2.3l1.5 1.5A7 7 0 0 0 12 5zm0 12a5 5 0 0 1-5-5c0-.8.2-1.6.6-2.3L6.1 8.2A7 7 0 0 0 12 19v3l5-4-5-4v3z"/>',
    home: '<path d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/>',
    sparkle: '<path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2zm7 12 .9 2.6L22.5 17l-2.6.9L19 20.5l-.9-2.6-2.6-.9 2.6-.9L19 14zM5 14l.8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14z"/>',
    key: '<path d="M14 2a8 8 0 0 0-7.7 10.2L2 16.5V22h5.5v-2H10v-2.5h2.3l1.5-1.5A8 8 0 1 0 14 2zm3 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>',
    office: '<path d="M4 2h11v20h-3v-4h-5v4H4V2zm3 3v2h2V5H7zm4 0v2h2V5h-2zM7 9v2h2V9H7zm4 0v2h2V9h-2zm-4 4v2h2v-2H7zm4 0v2h2v-2h-2zm6-6h4v15h-4V7zm1.5 2v2H20V9h-1.5zm0 4v2H20v-2h-1.5z"/>',
    box: '<path d="M12 2 3 6.5v11L12 22l9-4.5v-11L12 2zm0 2.2 6.2 3.1L12 10.4 5.8 7.3 12 4.2zM5 9l6 3v7.3l-6-3V9zm14 0v7.3l-6 3V12l6-3z"/>',
    building: '<path d="M3 21V7l7-4v4l7-3v17h4v2H1v-2h2zm3-11v2h2v-2H6zm0 4v2h2v-2H6zm6-4v2h2v-2h-2zm0 4v2h2v-2h-2z"/>',
    oven: '<path d="M4 2h16v20H4V2zm2 2v3h12V4H6zm1 1h2v1H7V5zm4 0h2v1h-2V5zm-5 4v11h12V9H6zm2 2h8v7H8v-7z"/>',
    fridge: '<path d="M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm1 2v5h10V4H7zm0 7v9h10v-9H7zm1-5h2v2H8V6zm0 7h2v3H8v-3z"/>',
    window: '<path d="M3 3h18v18H3V3zm2 2v6h6V5H5zm8 0v6h6V5h-6zM5 13v6h6v-6H5zm8 0v6h6v-6h-6z"/>',
    carpet: '<path d="M3 6h18v3H3V6zm0 5h18v7H3v-7zm2 2v3h2v-3H5zm4 0v3h2v-3H9zm4 0v3h2v-3h-2zm4 0v3h2v-3h-2zM2 19h20v2H2v-2z"/>',
    check: '<path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/>'
  };
  var icon = function (name, cls) {
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">' + (P[name] || P.sparkle) + "</svg>";
  };

  /* ---------- Colours & simple text bindings ---------- */
  var colors = C.colors || {};
  var root = document.documentElement.style;
  var varMap = { primary: "--primary", primaryDark: "--primary-dark", white: "--white", mint: "--mint", ink: "--ink", accent: "--accent" };
  Object.keys(varMap).forEach(function (k) { if (colors[k]) root.setProperty(varMap[k], colors[k]); });

  $$("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (typeof v === "string") el.textContent = v;
  });

  var contact = C.contact || {};
  $$("[data-tel]").forEach(function (a) { if (contact.phoneTel) a.href = "tel:" + contact.phoneTel; });
  $$("[data-email]").forEach(function (a) { if (contact.email) a.href = "mailto:" + contact.email; });
  var waLink = function (text) {
    return "https://wa.me/" + (contact.whatsappNumber || "") + (text ? "?text=" + encodeURIComponent(text) : "");
  };
  var features = C.features || {};
  $$("[data-whatsapp]").forEach(function (a) {
    a.href = waLink("Hi " + (get("brand.fullName") || "") + ", I'd like a cleaning quote.");
    if (features.whatsapp === false) a.hidden = true;
  });

  if (get("template.isPreview") === false) { var b = $(".template-banner"); if (b) b.hidden = true; }
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header / mobile nav ---------- */
  var toggle = $(".nav-toggle"), nav = $("#nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("#nav a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); });
  });

  /* ---------- Hero pills ---------- */
  $("#hero-pills").innerHTML = (get("hero.pills") || []).map(function (p) {
    return '<li class="pill">' + icon("check") + esc(p) + "</li>";
  }).join("");

  /* ---------- Photos (from site-config.js) ---------- */
  var imgs = C.images || {};
  var heroPhoto = $("#hero-photo");
  if (heroPhoto && imgs.hero && imgs.hero.src) {
    heroPhoto.src = imgs.hero.src;
    heroPhoto.alt = imgs.hero.alt || "";
  }
  var gallery = imgs.gallery || [];
  if (features.gallery === false || !gallery.length) { var gs = $("#gallery"); if (gs) gs.hidden = true; }
  else if ($("#gallery-grid")) {
    $("#gallery-grid").innerHTML = gallery.map(function (g) {
      return '<figure class="gallery-item"><img src="' + esc(g.src) + '" alt="' + esc(g.alt || "") + '" width="1300" height="867" loading="lazy" decoding="async">' +
        (g.caption ? "<figcaption>" + esc(g.caption) + "</figcaption>" : "") + "</figure>";
    }).join("");
  }

  /* ---------- Trust bar ---------- */
  $("#trust-items").innerHTML = (C.trust || []).map(function (t) {
    return '<div class="trust-item"><span class="trust-icon">' + icon(t.icon) + '</span><div><strong>' + esc(t.title) + "</strong><p>" + esc(t.text) + "</p></div></div>";
  }).join("");

  /* ---------- Services ---------- */
  $("#services-grid").innerHTML = (C.services || []).map(function (s) {
    return '<article class="card service-card"><span class="card-icon">' + icon(s.icon) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + '</p><a class="card-link" href="#estimate" data-clean="' + esc(s.link || "") + '">Get an estimate <span aria-hidden="true">→</span></a></article>';
  }).join("");

  /* ---------- Checklist tabs ---------- */
  var checklist = C.checklist || [];
  $("#checklist-tabs").innerHTML = checklist.map(function (r, i) {
    return '<button class="tab" role="tab" id="tab-' + esc(r.id) + '" aria-controls="panel-' + esc(r.id) + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(r.label) + "</button>";
  }).join("");
  $("#checklist-panels").innerHTML = checklist.map(function (r, i) {
    return '<div class="tab-panel" role="tabpanel" id="panel-' + esc(r.id) + '" aria-labelledby="tab-' + esc(r.id) + '"' + (i === 0 ? "" : " hidden") + '><h3>' + esc(r.label) + ' checklist</h3><ul class="check-list">' +
      r.items.map(function (it) { return "<li>" + icon("check") + "<span>" + esc(it) + "</span></li>"; }).join("") + "</ul></div>";
  }).join("");
  var tabs = $$(".tab");
  var selectTab = function (t) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", String(on));
      x.tabIndex = on ? 0 : -1;
      $("#" + x.getAttribute("aria-controls")).hidden = !on;
    });
  };
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
      if (n === null) return;
      e.preventDefault();
      n = (n + tabs.length) % tabs.length;
      selectTab(tabs[n]); tabs[n].focus();
    });
  });

  /* ---------- How it works ---------- */
  $("#how-steps").innerHTML = (C.how || []).map(function (h, i) {
    return '<li class="how-step"><span class="how-num">' + (i + 1) + "</span><h3>" + esc(h.title) + "</h3><p>" + esc(h.text) + "</p></li>";
  }).join("");

  /* ---------- Reviews ---------- */
  if (features.reviews === false) $("#reviews").hidden = true;
  $("#reviews-grid").innerHTML = (C.reviews || []).map(function (r) {
    var stars = Math.max(0, Math.min(5, r.stars || 5));
    return '<figure class="review"><div class="stars" aria-label="' + stars + ' out of 5 stars">' + "★".repeat(stars) + "☆".repeat(5 - stars) + '</div><blockquote>“' + esc(r.text) + '”</blockquote><figcaption><span class="avatar" aria-hidden="true">' + esc((r.name || "?").charAt(0)) + "</span><span><strong>" + esc(r.name) + "</strong><small>" + esc(r.place) + " · Example review</small></span></figcaption></figure>";
  }).join("");

  /* ---------- Areas ---------- */
  $("#area-list").innerHTML = (get("areas.towns") || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

  /* ---------- Hours ---------- */
  $("#hours-list").innerHTML = (contact.hours || []).map(function (h) { return "<li><span>" + esc(h[0]) + "</span><span>" + esc(h[1]) + "</span></li>"; }).join("");

  /* ---------- FAQ ---------- */
  var faqs = C.faqs || [];
  $("#faq-list").innerHTML = faqs.map(function (f, i) {
    return '<div class="faq-item"><h3><button type="button" class="faq-q" aria-expanded="false" aria-controls="faq-a-' + i + '" id="faq-q-' + i + '"><span>' + esc(f.q) + '</span><span class="faq-icon" aria-hidden="true"></span></button></h3><div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '" hidden><p>' + esc(f.a) + "</p></div></div>";
  }).join("");
  $$(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      $("#" + btn.getAttribute("aria-controls")).hidden = open;
    });
  });

  /* ---------- Structured data ---------- */
  var siteUrl = get("template.siteUrl") || location.origin;
  var ld = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "additionalType": "https://en.wikipedia.org/wiki/Cleaning",
    "@id": siteUrl + "/#business",
    name: get("brand.fullName"),
    description: get("brand.tagline"),
    url: siteUrl + "/",
    logo: siteUrl + "/assets/logo.svg",
    image: siteUrl + "/og-image.png",
    telephone: contact.phoneTel,
    email: contact.email,
    priceRange: "££",
    address: { "@type": "PostalAddress", addressLocality: contact.address, addressCountry: "GB" },
    areaServed: (get("areas.towns") || []).map(function (t) { return { "@type": "Place", name: t }; }),
    openingHoursSpecification: (contact.hours || []).filter(function (h) { return !/closed/i.test(h[1]); }).map(function (h) {
      var days = { "Monday – Friday": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "Saturday": ["Saturday"], "Sunday": ["Sunday"] }[h[0]] || [h[0]];
      var t = h[1].split(/\s*[–-]\s*/);
      return { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: t[0], closes: t[1] };
    }),
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: "Cleaning services",
      itemListElement: (C.services || []).map(function (s) { return { "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } }; })
    }
  };
  $("#ld-business").textContent = JSON.stringify(ld);
  $("#ld-faq").textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }; })
  });

  /* ---------- Estimator ---------- */
  var E = C.estimator || {};
  if (features.estimator === false) { var es = $("#estimate"); if (es) es.hidden = true; return; }
  var cur = E.currency || "£";
  var state = {
    step: 1,
    type: (E.cleanTypes && E.cleanTypes[0] && E.cleanTypes[0].id) || null,
    bedrooms: (E.defaults && E.defaults.bedrooms) || 2,
    bathrooms: (E.defaults && E.defaults.bathrooms) || 1,
    addons: [],
    day: null,
    time: "Any time"
  };
  var money = function (n) { return cur + Math.round(n); };
  var typeById = function (id) { return (E.cleanTypes || []).filter(function (t) { return t.id === id; })[0]; };

  $("#clean-types").innerHTML = (E.cleanTypes || []).map(function (t) {
    return '<label class="option"><input type="radio" name="cleanType" value="' + esc(t.id) + '"' + (t.id === state.type ? " checked" : "") + '><span class="option-body"><span class="option-icon">' + icon(t.icon) + '</span><strong>' + esc(t.label) + "</strong><small>" + esc(t.text) + '</small><span class="option-from">from ' + money(t.base + ((E.defaults || {}).bedrooms || 0) * t.perBedroom + ((E.defaults || {}).bathrooms || 0) * t.perBathroom) + "</span></span></label>";
  }).join("");
  $("#addons").innerHTML = (E.addons || []).map(function (a) {
    return '<label class="addon"><input type="checkbox" name="addon" value="' + esc(a.id) + '"><span class="addon-body"><span class="option-icon">' + icon(a.icon) + '</span><strong>' + esc(a.label) + '</strong><small>+' + money(a.price) + "</small></span></label>";
  }).join("");
  $("#days").innerHTML = (E.days || []).map(function (d) {
    return '<label class="day"><input type="radio" name="day" value="' + esc(d) + '"><span>' + esc(d) + "</span></label>";
  }).join("");
  if (E.disclaimer) $("#rates-disclaimer").textContent = E.disclaimer;

  var calc = function () {
    var t = typeById(state.type);
    if (!t) return { total: 0, lines: [] };
    var lines = [{ label: t.label, price: t.base }];
    var bed = state.bedrooms * t.perBedroom, bath = state.bathrooms * t.perBathroom;
    lines.push({ label: state.bedrooms + " bedroom" + (state.bedrooms === 1 ? "" : "s"), price: bed });
    lines.push({ label: state.bathrooms + " bathroom" + (state.bathrooms === 1 ? "" : "s"), price: bath });
    state.addons.forEach(function (id) {
      var a = (E.addons || []).filter(function (x) { return x.id === id; })[0];
      if (a) lines.push({ label: a.label, price: a.price });
    });
    return { total: lines.reduce(function (s, l) { return s + l.price; }, 0), lines: lines, type: t };
  };

  var renderPanel = function () {
    var r = calc();
    $("#panel-price").textContent = money(r.total) + "*";
    $("#panel-unit").textContent = r.type ? "Estimated, " + r.type.unit : "";
    $("#panel-lines").innerHTML = r.lines.map(function (l) { return "<li><span>" + esc(l.label) + "</span><span>" + money(l.price) + "</span></li>"; }).join("");
    $("#panel-whatsapp").href = waLink(buildMessage());
    $("#bedrooms-value").textContent = state.bedrooms;
    $("#bathrooms-value").textContent = state.bathrooms;
    $("#commercial-note").hidden = state.type !== "commercial";
  };

  var buildMessage = function () {
    var r = calc();
    var addonNames = state.addons.map(function (id) { var a = (E.addons || []).filter(function (x) { return x.id === id; })[0]; return a ? a.label : id; });
    var out = [
      "Hi " + (get("brand.fullName") || "") + ", I'd like a cleaning estimate.",
      "Clean: " + (r.type ? r.type.label : "-"),
      "Bedrooms: " + state.bedrooms,
      "Bathrooms: " + state.bathrooms,
      "Extras: " + (addonNames.length ? addonNames.join(", ") : "None"),
      "Preferred day: " + (state.day || "Not chosen") + " (" + state.time + ")",
      "Guide estimate: " + money(r.total) + " " + (r.type ? r.type.unit : "") + " (example rates)"
    ];
    var n = $("#c-name").value.trim(), p = $("#c-phone").value.trim(), e = $("#c-email").value.trim(), pc = $("#c-postcode").value.trim(), notes = $("#c-notes").value.trim();
    if (n) out.push("Name: " + n);
    if (p) out.push("Phone: " + p);
    if (e) out.push("Email: " + e);
    if (pc) out.push("Postcode: " + pc.toUpperCase());
    if (notes) out.push("Notes: " + notes);
    return out.join("\n");
  };

  var summaryHtml = function () {
    var r = calc();
    return '<div class="summary-head"><strong>Your guide estimate</strong><span>' + money(r.total) + "* " + esc(r.type ? r.type.unit : "") + "</span></div><ul>" +
      r.lines.map(function (l) { return "<li><span>" + esc(l.label) + "</span><span>" + money(l.price) + "</span></li>"; }).join("") +
      "</ul><p class=\"summary-meta\">Preferred day: " + esc(state.day || "-") + " · " + esc(state.time) + "</p>";
  };

  $("#estimator-form").addEventListener("change", function (e) {
    var el = e.target;
    if (el.name === "cleanType") state.type = el.value;
    if (el.name === "addon") state.addons = $$('input[name="addon"]:checked').map(function (x) { return x.value; });
    if (el.name === "day") { state.day = el.value; $("#day-error").hidden = true; }
    if (el.id === "pref-time") state.time = el.value;
    renderPanel();
  });
  $$(".stepper").forEach(function (st) {
    var key = st.getAttribute("data-counter");
    $$(".step-btn", st).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lim = (E.limits && E.limits[key]) || [0, 10];
        state[key] = Math.max(lim[0], Math.min(lim[1], state[key] + Number(btn.getAttribute("data-dir"))));
        renderPanel();
      });
    });
  });

  var steps = $$(".step");
  var showStep = function (n, focus) {
    state.step = n;
    steps.forEach(function (s) { s.classList.toggle("is-active", Number(s.getAttribute("data-step")) === n); });
    $$("#steps-nav li").forEach(function (li) {
      var s = Number(li.getAttribute("data-step"));
      li.classList.toggle("is-current", s === n);
      li.classList.toggle("is-done", s < n);
      if (s === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    $("#btn-back").hidden = n === 1 || n === 6;
    $("#btn-next").hidden = n >= 5;
    $("#btn-submit").hidden = n !== 5;
    $("#step-actions").hidden = n === 6;
    $(".estimator").classList.toggle("is-done", n === 6);
    if (n === 5) $("#summary-box").innerHTML = summaryHtml();
    if (focus) {
      var active = steps.filter(function (s) { return Number(s.getAttribute("data-step")) === n; })[0];
      var target = n === 6 ? active : $("legend", active);
      if (target) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
      var top = $("#estimate").getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.5) $("#estimate").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  var err = function (msg) { var e = $("#form-error"); e.textContent = msg || ""; e.hidden = !msg; };

  $("#btn-next").addEventListener("click", function () {
    var de = $("#day-error");
    if (state.step === 4 && !state.day) { de.textContent = "Please choose a preferred day, or pick Flexible."; de.hidden = false; return; }
    de.hidden = true;
    showStep(state.step + 1, true);
  });
  $("#btn-back").addEventListener("click", function () { err(""); showStep(state.step - 1, true); });

  function showSendProblem() {
    $("#done-title").textContent = "Your estimate request is ready.";
    $("#done-text").textContent = "Sorry, we couldn't send your request automatically. Please send it on WhatsApp or give us a call and we'll confirm your booking.";
  }

  function enquiryPayload() {
    var r = calc();
    var addonNames = state.addons.map(function (id) { var a = (E.addons || []).filter(function (x) { return x.id === id; })[0]; return a ? a.label : id; });
    return {
      name: $("#c-name").value.trim(),
      phone: $("#c-phone").value.trim(),
      email: $("#c-email").value.trim(),
      postcode: $("#c-postcode").value.trim().toUpperCase(),
      notes: $("#c-notes").value.trim(),
      cleanType: r.type ? r.type.label : "",
      bedrooms: state.bedrooms,
      bathrooms: state.bathrooms,
      addons: addonNames,
      day: state.day || "",
      time: state.time,
      estimate: money(r.total) + (r.type ? " " + r.type.unit : ""),
      summary: buildMessage(),
      _hp: $("#c-hp") ? $("#c-hp").value : ""
    };
  }

  function sendEnquiry(payload) {
    var endpoint = (C.enquiry && C.enquiry.endpoint) || "/api/enquiry";
    if (!window.fetch) return Promise.reject(new Error("fetch unsupported"));
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        if (!res.ok || !data) return { ok: false };
        return data;
      });
    });
  }

  $("#estimator-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var missing = [];
    [["#c-name", "your name"], ["#c-phone", "your phone number"], ["#c-postcode", "your postcode"]].forEach(function (f) {
      var el = $(f[0]);
      var bad = !el.value.trim();
      el.classList.toggle("is-invalid", bad);
      el.setAttribute("aria-invalid", String(bad));
      if (bad) missing.push(f[1]);
    });
    var email = $("#c-email");
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { missing.push("a valid email"); email.classList.add("is-invalid"); } else email.classList.remove("is-invalid");
    if (missing.length) { err("Please add " + missing.join(", ") + "."); return; }
    err("");
    $("#done-name").textContent = $("#c-name").value.trim().split(/\s+/)[0];
    var msg = buildMessage();
    $("#message-preview").textContent = msg;
    $("#done-whatsapp").href = waLink(msg);
    if (features.whatsapp === false) $("#done-whatsapp").hidden = true;

    var btn = $("#btn-submit");
    var payload = enquiryPayload();
    btn.disabled = true;
    btn.textContent = "Sending…";
    sendEnquiry(payload).then(function (res) {
      if (res && res.ok && res.mode === "demo") {
        $("#done-title").textContent = "Your estimate request is ready.";
        $("#done-text").textContent = "This preview is in demo mode, so nothing was emailed. Send it to us on WhatsApp in one tap, or give us a call and we'll confirm your booking.";
      } else if (res && res.ok) {
        $("#done-title").textContent = "We've received your estimate request.";
        $("#done-text").textContent = "We'll be in touch shortly to confirm your booking. You can also send it on WhatsApp or give us a call.";
      } else {
        showSendProblem();
      }
    }).catch(function () {
      showSendProblem();
    }).then(function () {
      btn.disabled = false;
      btn.textContent = "Get My Estimate";
      showStep(6, true);
    });
  });
  $("#start-again").addEventListener("click", function () {
    $("#estimator-form").reset();
    state.addons = []; state.day = null; state.time = "Any time";
    state.bedrooms = (E.defaults && E.defaults.bedrooms) || 2;
    state.bathrooms = (E.defaults && E.defaults.bathrooms) || 1;
    var first = $('input[name="cleanType"]'); if (first) { first.checked = true; state.type = first.value; }
    renderPanel();
    showStep(1, true);
  });

  // Service card links preselect the matching clean type
  $$("[data-clean]").forEach(function (a) {
    a.addEventListener("click", function () {
      var id = a.getAttribute("data-clean");
      var input = $('input[name="cleanType"][value="' + id + '"]');
      if (input) { input.checked = true; state.type = id; renderPanel(); }
      if (state.step === 6) return;
      showStep(1, false);
    });
  });

  renderPanel();
  showStep(1, false);

  /* ---------- Sticky mobile bar: hide while estimator is on screen ---------- */
  var bar = $(".mobile-bar");
  if (features.stickyMobileBar === false) { bar.hidden = true; document.body.classList.add("no-mobile-bar"); }
  else if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-hidden", entries[0].isIntersecting);
    }, { threshold: 0.15 }).observe($("#estimate"));
  }
})();
