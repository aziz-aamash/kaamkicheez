/* Shared helpers: Meta Pixel, WhatsApp links, small utilities */
(function () {
  var C = window.KKC || {};

  // ---------- Meta Pixel (loads only if an ID is set in config.js) ----------
  window.kkcTrack = function () {}; // no-op until pixel loads
  if (C.metaPixelId) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", C.metaPixelId);
    fbq("track", "PageView");
    window.kkcTrack = function (event, data, opts) {
      try { fbq("track", event, data || {}, opts || {}); } catch (e) {}
    };
  }

  // ---------- Formatting ----------
  window.kkcRs = function (n) {
    return "Rs " + Number(n).toLocaleString("en-PK");
  };

  window.kkcWaLink = function (text) {
    return "https://wa.me/" + C.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  };

  // ---------- Fill WhatsApp links / numbers / year on every page ----------
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = kkcWaLink(a.getAttribute("data-wa") || "Assalam o Alaikum! Mujhe " + (((window.KKC_PAGE && C.products && C.products[window.KKC_PAGE]) || C.product || {}).name || "product") + " ke baare mein maloomat chahiye.");
      a.target = "_blank"; a.rel = "noopener";
    });
    document.querySelectorAll("[data-wa-number]").forEach(function (el) { el.textContent = C.whatsappDisplay; });
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll("[data-store]").forEach(function (el) { el.textContent = C.storeName; });
  });
})();
