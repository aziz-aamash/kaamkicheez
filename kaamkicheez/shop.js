/* Renders product cards from config.js into any element with [data-products] */
(function () {
  var C = window.KKC || {};
  var list = C.products || {};
  document.querySelectorAll("[data-products]").forEach(function (box) {
    var skip = box.getAttribute("data-exclude");
    (C.shopOrder || Object.keys(list)).forEach(function (key) {
      if (!list[key]) return;
      if (key === skip) return;
      var p = list[key];
      var from = p.packages[0].price;
      var multi = p.packages.length > 1;
      var a = document.createElement("a");
      a.className = "prod-card";
      a.href = p.url;
      a.innerHTML =
        '<div class="pc-img"><img src="' + p.image + '" alt="' + p.name + '" width="450" height="450" loading="lazy" /></div>' +
        '<div class="pc-body"><h3>' + p.name + "</h3>" +
        "<p>" + (p.blurb || "") + "</p>" +
        '<div class="pc-price">' + (multi ? "From " : "") + kkcRs(from) + "</div>" +
        '<span class="pc-btn">View &amp; order →</span></div>';
      box.appendChild(a);
    });
  });
})();
