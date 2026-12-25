(function () {
  "use strict";
  var d = document, C = window.MCA_CONFIG || {};
  d.documentElement.classList.add("js");
  function bad(t) {
    var g = t.closest("[data-hide-on-error]");
    if (g) { g.remove(); return; }
    if (!t.closest(".img-frame")) return;
    var p = d.createElement("div"); p.className = "image-placeholder"; p.setAttribute("role", "img"); p.setAttribute("aria-label", "Photo coming soon");
    p.innerHTML = '<i class="bi bi-image" aria-hidden="true"></i><span>Photo coming soon</span>';
    t.replaceWith(p);
  }
  d.addEventListener("error", function (e) { if (e.target.tagName === "IMG") bad(e.target); }, true);
  [].slice.call(d.images).forEach(function (i) { if (i.complete && i.naturalWidth === 0 && i.getAttribute("src")) bad(i); });
  var y = d.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
  function track(n) { if (window.gtag) window.gtag("event", n); }
  if (C.ga4) {
    var s = d.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(C.ga4); d.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date()); window.gtag("config", C.ga4, { anonymize_ip: true });
  }
  d.addEventListener("click", function (e) {
    var a = e.target.closest("[data-track]"); if (a) track(a.dataset.track);
  });
  var top = d.getElementById("toTop");
  if (top) {
    window.addEventListener("scroll", function () { top.classList.toggle("show", window.scrollY > 400); }, { passive: true });
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
  var rv = d.querySelectorAll(".section,.cta-yellow,.hl-wrap");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: 0.05 });
    rv.forEach(function (r) { r.classList.add("reveal"); io.observe(r); });
  }
  /* Gallery filter + lightbox */
  d.querySelectorAll(".btn-filter").forEach(function (b) {
    b.addEventListener("click", function () {
      d.querySelectorAll(".btn-filter").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      var f = b.dataset.filter;
      d.querySelectorAll(".g-item").forEach(function (i) { i.classList.toggle("is-hidden", f !== "all" && i.dataset.cat !== f); });
    });
  });
  var lbEl = d.getElementById("lightbox"), idx = 0;
  function list() { return [].slice.call(d.querySelectorAll(".g-item:not(.is-hidden) .g-link")); }
  function show(i) {
    var l = list(); if (!l.length) return;
    idx = (i + l.length) % l.length;
    var a = l[idx];
    d.getElementById("lightboxImg").src = a.dataset.src;
    d.getElementById("lightboxImg").alt = a.dataset.alt;
    d.getElementById("lightboxCap").textContent = a.dataset.cap;
  }
  if (lbEl) {
    d.addEventListener("click", function (e) {
      var a = e.target.closest(".g-link"); if (!a) return;
      e.preventDefault(); show(list().indexOf(a)); bootstrap.Modal.getOrCreateInstance(lbEl).show();
    });
    d.getElementById("lbPrev").addEventListener("click", function () { show(idx - 1); });
    d.getElementById("lbNext").addEventListener("click", function () { show(idx + 1); });
    d.addEventListener("keydown", function (e) {
      if (!lbEl.classList.contains("show")) return;
      if (e.key === "ArrowLeft") show(idx - 1); else if (e.key === "ArrowRight") show(idx + 1);
    });
  }
  /* Forms */
  function status(f, type, msg) { var s = f.querySelector(".form-status"); s.className = "col-12 form-status " + type; s.textContent = msg; }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
  d.querySelectorAll("input[data-future]").forEach(function (i) { i.min = iso; });
  function check(f) {
    f.classList.add("was-validated");
    f.querySelectorAll("input[data-future]").forEach(function (i) {
      i.setCustomValidity(i.value && i.value < iso ? "Please choose today or a future date." : "");
    });
    return f.checkValidity();
  }
  function waText(kind, fd) {
    var title = kind === "turf" ? "Turf booking enquiry" : "Indoor games booking enquiry";
    var rows = [["Name", "name"], ["Mobile", "mobile"], ["Game", "game"], ["Sport", "sport"], ["Date", "date"], ["Time", "time"], ["Duration", "duration"], ["Players", "players"], ["Notes", "message"]];
    var t = title + " - Mahi Cricket Academy\n";
    rows.forEach(function (r) { var v = fd.get(r[1]); if (v) t += r[0] + ": " + v + "\n"; });
    return t + "(Enquiry only. Please confirm availability and price.)";
  }
  d.querySelectorAll("form[data-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var kind = f.dataset.form, fd = new FormData(f);
      if (fd.get("_honey")) return;
      if (!check(f)) { status(f, "err", "Please correct the highlighted fields and try again."); return; }
      if (kind === "turf" || kind === "indoor") {
        if (!C.whatsapp) { status(f, "err", "WhatsApp enquiries are not set up yet, so nothing was sent. Please use the Contact page."); return; }
        window.open("https://wa.me/" + String(C.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(waText(kind, fd)), "_blank", "noopener");
        status(f, "ok", "WhatsApp has opened with your enquiry. Press send there to submit it. This is not a confirmed booking.");
        track(kind + "_enquiry"); return;
      }
      if (!C.formEndpoint) { status(f, "err", "Online enquiries are not available yet, so nothing was sent. Please contact the academy directly."); return; }
      var b = f.querySelector("button[type=submit]"); b.disabled = true; status(f, "info", "Sending your enquiry...");
      fetch(C.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: fd })
        .then(function (r) { if (!r.ok) throw new Error("fail"); f.reset(); f.classList.remove("was-validated"); status(f, "ok", "Your enquiry was sent. The academy will contact you. This is not a confirmed admission or booking."); track(kind + "_enquiry"); })
        .catch(function () { status(f, "err", "Sorry, your enquiry could not be sent. Please try again or contact the academy directly."); })
        .then(function () { b.disabled = false; });
    });
  });
  var q = new URLSearchParams(location.search).get("programme"), sel = d.getElementById("ad-programme");
  if (q && sel) { [].slice.call(sel.options).forEach(function (o) { if (o.text.toLowerCase().indexOf(q) === 0) sel.value = o.text; }); }
  function hashModal() {
    var m = { "#book-turf": "turfModal", "#book-indoor": "indoorModal" }[location.hash];
    var el = m && d.getElementById(m); if (el) bootstrap.Modal.getOrCreateInstance(el).show();
  }
  window.addEventListener("load", hashModal); window.addEventListener("hashchange", hashModal);
})();
