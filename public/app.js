/* Zingo site engine. You don't need to edit this file — edit content.js instead. */
(function () {
  var EN = window.ZINGO || (typeof ZINGO !== "undefined" ? ZINGO : null);
  if (!EN) return;
  var ES = typeof ZINGO_ES !== "undefined" ? ZINGO_ES : {};
  /* language: pages inside /es/ are Spanish */
  var isES = /^\/es(\/|$)/.test(location.pathname);
  document.documentElement.lang = isES ? "es" : "en";
  function merge(base, over) {
    if (Array.isArray(base)) {
      if (!Array.isArray(over)) return base;
      return (typeof base[0] === "object" && base[0] !== null)
        ? base.map(function (b, i) { return over[i] ? merge(b, over[i]) : b; }) : over;
    }
    if (base && typeof base === "object") {
      var o = {}; for (var k in base) o[k] = (over && k in over) ? merge(base[k], over[k]) : base[k]; return o;
    }
    return over === undefined ? base : over;
  }
  var Z = isES ? merge(EN, ES) : EN;
  window.ZINGO_ACTIVE = Z;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  };
  var clear = function (n) { if (n) n.textContent = ""; return n; };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, Z); };

  /* real brand font (Sofia Pro) from Adobe Fonts, if an ID is set in content.js */
  if (Z.adobeFontsID) {
    var lk = document.createElement("link"); lk.rel = "stylesheet";
    lk.href = "https://use.typekit.net/" + Z.adobeFontsID + ".css"; document.head.appendChild(lk);
  }

  var tel = "tel:+1" + Z.phone.replace(/\D/g, "").slice(-10);
  var mapQ = encodeURIComponent("Zingo Tacos " + Z.address + " " + Z.city);
  var links = {
    order: Z.orderLink, phone: tel, instagram: Z.instagram,
    map: "https://www.google.com/maps/search/?api=1&query=" + mapQ,
    site: Z.siteUrl,
  };
  links.google = Z.googleReviews || links.map;
  links.yelp = Z.yelp || "https://www.yelp.com/search?find_desc=" + encodeURIComponent("Zingo Tacos") + "&find_loc=" + encodeURIComponent(Z.address + ", " + Z.city);

  /* page title + search description */
  var pageKey = document.body.getAttribute("data-page");
  if (pageKey && Z.seo && Z.seo[pageKey]) {
    document.title = Z.seo[pageKey].title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", Z.seo[pageKey].description);
  }

  /* keep visitors in their language: /catering -> /es/catering */
  $$("a[href^='/']").forEach(function (n) {
    var h = n.getAttribute("href");
    if (n.hasAttribute("data-lang-switch") || /^\/(photos|es)(\/|$)/.test(h) || /\.[a-z]+$/.test(h)) return;
    if (isES) n.setAttribute("href", "/es" + (h === "/" ? "/" : h));
  });
  var here = location.pathname.replace(/^\/es/, "").replace(/\.html$/, "").replace(/\/index$/, "/") || "/";
  $$("[data-lang-switch]").forEach(function (n) {
    n.href = isES ? here : "/es" + (here === "/" ? "/" : here);
    n.setAttribute("hreflang", isES ? "en" : "es");
    n.setAttribute("lang", isES ? "en" : "es");
  });

  /* plain text */
  $$("[data-text]").forEach(function (n) { var v = get(n.getAttribute("data-text")); if (v != null) n.textContent = v; });
  $$("[data-href]").forEach(function (n) { n.href = links[n.getAttribute("data-href")]; });
  $$("[data-hide-empty]").forEach(function (n) { if (!get(n.getAttribute("data-hide-empty"))) n.hidden = true; });

  /* multi-paragraph text: blank line in content.js = new paragraph */
  function paras(box, text) {
    clear(box);
    String(text || "").split(/\n\s*\n/).forEach(function (t) { if (t.trim()) box.appendChild(el("p", null, t.trim())); });
  }
  $$("[data-paras]").forEach(function (n) { paras(n, get(n.getAttribute("data-paras"))); });

  /* photos & videos: each space shows a video, a photo, or an empty box until you add one */
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function pauseButton(v, wrap) {           /* ADA: anything that moves on its own can be paused */
    var b = el("button", { type: "button", class: "media-pause", "aria-pressed": "false" }, Z.ui.pauseVideo);
    b.addEventListener("click", function () {
      if (v.paused) { v.play(); b.textContent = Z.ui.pauseVideo; b.setAttribute("aria-pressed", "false"); }
      else { v.pause(); b.textContent = Z.ui.playVideo; b.setAttribute("aria-pressed", "true"); }
    });
    if (reduceMotion) { b.textContent = Z.ui.playVideo; b.setAttribute("aria-pressed", "true"); }
    wrap.appendChild(b);
  }
  function videoEl(file, poster, alt) {
    var v = el("video", { src: "/photos/" + file, muted: "", loop: "", playsinline: "", preload: "metadata" });
    v.muted = true; v.loop = true; v.playsInline = true;
    if (poster) v.setAttribute("poster", "/photos/" + poster);
    if (alt) { v.setAttribute("aria-label", alt); v.setAttribute("role", "img"); }
    if (!reduceMotion) { v.autoplay = true; v.setAttribute("autoplay", ""); }
    return v;
  }
  function photo(box, file, alt, hint, video) {
    box.textContent = ""; box.classList.remove("is-empty");
    if (video) {
      box.classList.add("has-video");
      box.appendChild(videoEl(video, file, alt)); pauseButton(box.firstChild, box);
    } else if (file) { box.appendChild(el("img", { src: "/photos/" + file, alt: alt || "", loading: "lazy" })); }
    else {
      box.classList.add("is-empty");
      var s = el("div", { class: "slot" });
      s.appendChild(el("span", { class: "caps" }, Z.ui.photo));
      s.appendChild(el("span", null, hint || "Add in content.js"));
      box.appendChild(s);
    }
  }
  $$("[data-photo]").forEach(function (n) {
    var p = n.getAttribute("data-photo");
    photo(n, get(p + ".photo"), get(p + ".alt"), n.getAttribute("data-hint"), get(p + ".video"));
  });
  if (Z.showEmptySlots === false) document.documentElement.classList.add("hide-empty-slots");

  /* homepage background */
  var bg = $(".home-bg");
  if (bg && Z.home.photo) bg.style.backgroundImage = "linear-gradient(rgba(9,44,32,.55),rgba(9,44,32,.55)),url('/photos/" + Z.home.photo + "')";
  $$(".home-bg video, .home-pause").forEach(function (x) { x.remove(); });
  if (bg && Z.home.video) {           /* full-screen background video */
    var hv = videoEl(Z.home.video, Z.home.photo, "");
    bg.appendChild(hv); bg.classList.add("has-video");
    var hw = $(".home-wrap") || document.body; pauseButton(hv, hw);
    hw.lastChild.classList.add("home-pause");
  }

  /* hours */
  $$("[data-list=hours]").forEach(function (dl) {
    clear(dl);
    Z.hours.forEach(function (h) { dl.appendChild(el("dt", null, h.days)); dl.appendChild(el("dd", null, h.time)); });
  });
  $$("[data-hours-line]").forEach(function (n) {
    n.textContent = Z.hours.map(function (h) { return h.days + " " + h.time; }).join(" · ");
  });

  /* catering options */
  var opts = $("[data-list=catering-options]");
  if (opts) clear(opts);
  if (opts) Z.catering.options.forEach(function (o, i) {
    var a = el("article", { class: "type" });
    var pb = el("div", { class: "photo" }); photo(pb, o.photo, o.alt, "16:9", o.video); a.appendChild(pb);
    a.appendChild(el("h3", null, o.name));
    a.appendChild(el("p", { class: "for sub" }, o.subtitle));
    var body = el("div", { class: "type-body" }); paras(body, o.text); a.appendChild(body);
    if (o.highlight) a.appendChild(el("p", { class: "script highlight" }, o.highlight));
    if (o.addon) { var ad = el("p", { class: "addon" }); ad.appendChild(el("span", null, "+ " + o.addon)); a.appendChild(ad); }
    var bf = el("p", { class: "for best" });
    bf.appendChild(el("strong", null, Z.ui.bestFor + " ")); bf.appendChild(document.createTextNode(o.bestFor));
    a.appendChild(bf);
    opts.appendChild(a);
  });

  /* FAQs (native open/close, works with keyboard and screen readers) */
  var faq = $("[data-list=faqs]");
  if (faq) clear(faq);
  if (faq) Z.catering.faqs.forEach(function (f) {
    var d = el("details"); d.appendChild(el("summary", null, f.q));
    var b = el("div"); paras(b, f.a); d.appendChild(b); faq.appendChild(d);
  });

  /* form choices */
  var ct = $("[data-list=catering-types]");
  if (ct) clear(ct);
  if (ct) {
    Z.catering.options.map(function (o) { return o.formLabel || o.name; }).concat([Z.catering.notSure || Z.ui.notSure]).forEach(function (name, i) {
      var l = el("label", { class: "opt" });
      var inp = el("input", { type: "radio", name: "catering_type", value: name });
      if (i === 0) inp.required = true;
      l.appendChild(inp); l.appendChild(document.createTextNode(" " + name)); ct.appendChild(l);
    });
  }
  /* add-on (Cafecito Caracol) only shows when the option that has an add-on is picked */
  var addonBox = $("#c-addon"), cafe = $("#c-cafe"), qtyWrap = $("#c-cafe-qty-wrap"), qty = $("#c-cafe-qty");
  var addonFor = Z.catering.options.filter(function (o) { return o.addon; }).map(function (o) { return o.formLabel || o.name; });
  function syncAddon() {
    if (!addonBox) return;
    var picked = $("input[name=catering_type]:checked");
    var show = !!picked && addonFor.indexOf(picked.value) > -1;
    addonBox.hidden = !show;
    if (!show) cafe.checked = false;
    qtyWrap.hidden = !cafe.checked; qty.required = cafe.checked; qty.disabled = !cafe.checked;
    if (!cafe.checked) { qty.value = ""; qty.removeAttribute("aria-invalid"); var e = document.getElementById("c-cafe-qty-err"); if (e) e.remove(); }
  }
  if (addonBox) {
    ct.addEventListener("change", syncAddon); cafe.addEventListener("change", syncAddon);
    var qf = addonBox.closest("form"); if (qf) qf.addEventListener("reset", function () { setTimeout(syncAddon, 0); });
    syncAddon();
  }
  var mt = $("[data-list=meats]");
  if (mt) clear(mt);
  if (mt) Z.catering.meats.forEach(function (m) {
    var l = el("label", { class: "opt" });
    l.appendChild(el("input", { type: "checkbox", name: "meats", value: m }));
    l.appendChild(document.createTextNode(" " + m)); mt.appendChild(l);
  });
  var tp = $("[data-list=topics]");
  if (tp) clear(tp);
  if (tp) {
    var ph = el("option", { value: "" }, Z.ui.fTopicChoose); ph.disabled = true; ph.selected = true; tp.appendChild(ph);
    Z.contact.topics.forEach(function (t) { tp.appendChild(el("option", { value: t }, t)); });
  }

  /* farmers markets */
  var mk = $("[data-list=markets]");
  if (mk) clear(mk);
  if (mk) Z.markets.list.forEach(function (m) {
    var li = el("li"), d = el("div");
    d.appendChild(el("h2", null, m.name));
    d.appendChild(el("p", null, m.address));
    d.appendChild(el("p", { class: "meta caps" }, m.when));
    li.appendChild(d);
    var act = el("div", { class: "actions" });
    var a = el("a", { class: "btn ghost", href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m.name + " " + m.address) }, Z.ui.directions);
    a.appendChild(el("span", { class: "sr-only" }, " " + Z.ui.to + " " + m.name));
    act.appendChild(a); li.appendChild(act); mk.appendChild(li);
  });
  var mp = $("[data-list=market-photos]");
  if (mp) clear(mp);
  if (mp) Z.markets.photos.forEach(function (p) { var b = el("div", { class: "photo" }); photo(b, p.photo, p.alt, "Square", p.video); mp.appendChild(b); });

  /* map */
  $$("iframe[data-map]").forEach(function (f) {
    f.src = "https://www.google.com/maps?q=" + encodeURIComponent(Z.address + ", " + Z.city) + "&output=embed";
    f.title = Z.ui.mapTitle + ", " + Z.address + ", " + Z.city;
  });

  /* forms: friendly validation, no double sends, honest success/failure messages */
  var formReady = Z.formID && !/YOUR_FORM_ID/.test(Z.formID);
  function fieldError(input, msg) {
    var id = input.id + "-err", e = document.getElementById(id);
    if (!msg) { if (e) e.remove(); input.removeAttribute("aria-invalid"); return; }
    if (!e) { e = el("span", { class: "err", id: id }); input.insertAdjacentElement("afterend", e); }
    e.textContent = msg; input.setAttribute("aria-invalid", "true");
    var d = (input.getAttribute("aria-describedby") || "").split(" ").filter(function (x) { return x && x !== id; });
    d.push(id); input.setAttribute("aria-describedby", d.join(" "));
  }
  function validate(f) {
    var first = null;
    $$("input[required]:not([type=radio]), select[required], textarea[required]", f).forEach(function (inp) {
      var msg = "";
      if (!inp.value.trim()) msg = Z.ui.errRequired;
      else if (inp.type === "email" && !inp.checkValidity()) msg = Z.ui.errEmail;
      else if (inp.id === "c-cafe-qty" && !inp.checkValidity()) msg = Z.catering.addonErr;
      else if (!inp.checkValidity()) msg = Z.ui.errRequired;
      fieldError(inp, msg); if (msg && !first) first = inp;
    });
    var radios = $$("input[type=radio][name=catering_type]", f);
    if (radios.length) {
      var grp = $("#c-type-group", f), ok = radios.some(function (r) { return r.checked; });
      var ge = $("#c-type-err", f);
      if (!ok) {
        if (!ge) { ge = el("span", { class: "err", id: "c-type-err" }); grp.appendChild(ge); }
        ge.textContent = Z.ui.errChoose; grp.setAttribute("aria-describedby", "c-type-err");
        if (!first) first = radios[0];
      } else if (ge) { ge.remove(); grp.removeAttribute("aria-describedby"); }
    }
    return first;
  }
  $$("form[data-ajax]").forEach(function (f) {
    f.setAttribute("novalidate", "");
    if (formReady) f.action = "https://formspree.io/f/" + Z.formID;
    f.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid")) fieldError(e.target, ""); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var s = $(".status", f), b = $("button[type=submit]", f);
      if (b.disabled) return;                       /* no double submits */
      var bad = validate(f);
      if (bad) { bad.focus(); return; }
      if (!formReady) { s.className = "status err"; s.textContent = get(f.getAttribute("data-unconfigured") || "ui.notConfigured"); s.focus(); return; }
      b.disabled = true; s.className = "status"; s.textContent = Z.ui.sendingWait || Z.ui.sending;
      fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw 0;
          f.reset(); s.textContent = get(f.getAttribute("data-sent") || "formSent") || Z.formSent; s.focus();
          setTimeout(function () { b.disabled = false; }, 8000);
        })
        .catch(function () { s.className = "status err"; s.textContent = Z.formError; s.focus(); b.disabled = false; });
    });
  });

  /* customer portal link (hidden until portal.enabled is true in content.js) */
  if (Z.portal && Z.portal.enabled) {
    var acct = (isES ? "/es" : "") + "/account";
    $$(".topbar nav ul").forEach(function (ul) {
      if ($("[data-portal-link]", ul)) return;
      var li = el("li"), a = el("a", { href: acct, "data-portal-link": "" }, Z.portal.label);
      if (document.body.getAttribute("data-page") === "account") a.setAttribute("aria-current", "page");
      li.appendChild(a); ul.appendChild(li);
    });
    $$(".site-foot .icons, .home-foot .icons").forEach(function (ic) {
      if (ic.parentNode.querySelector("[data-portal-foot]")) return;
      var a = el("a", { href: acct, class: "portal-foot", "data-portal-foot": "" }, Z.portal.label);
      ic.insertAdjacentElement("afterend", a);
    });
  }

  /* order button that stays at the bottom of the screen */
  function addSticky() {
    var all = document.querySelectorAll("#sticky-order");
    if (document.querySelector(".home-page")) {          /* not on the home page */
      for (var h = 0; h < all.length; h++) all[h].remove();
      return;
    }
    for (var i = 1; i < all.length; i++) all[i].remove();
    var so = all[0];
    if (!so) { so = el("a", { id: "sticky-order", class: "sticky-order" }); document.body.appendChild(so); }
    so.href = Z.orderLink; so.textContent = Z.ui.stickyOrder;
    document.body.classList.add("has-sticky");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addSticky); else addSticky();

  /* order pop-up: opens once per visit on arrival; skipped for crawlers/prerender */
  (function () {
    var P = Z.popup;
    if (!P || !P.show || navigator.webdriver || !window.HTMLDialogElement) return;
    var seen = false;
    try { seen = sessionStorage.getItem("zingoPopup") === "1"; sessionStorage.setItem("zingoPopup", "1"); } catch (e) {}
    if (seen) return;
    var d = el("dialog", { class: "order-pop", "aria-labelledby": "pop-title", "aria-describedby": "pop-text" });
    var x = el("button", { type: "button", class: "pop-close", "aria-label": P.close }, "\u00d7");
    x.addEventListener("click", function () { d.close(); });
    d.appendChild(x);
    d.appendChild(el("h2", { id: "pop-title" }, P.title));
    d.appendChild(el("p", { id: "pop-text" }, P.text));
    var btns = el("div", { class: "pop-btns" });
    if (P.deliveryLink) btns.appendChild(el("a", { class: "btn pop-btn", href: P.deliveryLink, target: "_blank", rel: "noopener" }, P.delivery));
    btns.appendChild(el("a", { class: "btn pop-btn", href: Z.orderLink }, P.pickup));
    btns.appendChild(el("a", { class: "btn pop-btn ghost", href: tel }, Z.ui.callOrder));
    d.appendChild(btns);
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });   /* click outside closes */
    d.addEventListener("close", function () { d.remove(); });
    document.body.appendChild(d);
    setTimeout(function () { d.showModal(); x.focus(); }, 400);
  })();
})();
