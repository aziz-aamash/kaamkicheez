/* Product page: gallery, packages, order form, submission */
(function () {
  var C = window.KKC;
  var P = (window.KKC_PAGE && C.products[window.KKC_PAGE]) || C.product;

  var CITIES = [
    "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta",
    "Gujranwala", "Sialkot", "Hyderabad", "Bahawalpur", "Sargodha", "Sukkur", "Sahiwal", "Rahim Yar Khan",
    "Dera Ghazi Khan", "Gujrat", "Sheikhupura", "Okara", "Jhang", "Kasur", "Abbottabad", "Mardan",
    "Mirpur (AJK)", "Muzaffarabad", "Larkana", "Nawabshah", "Chiniot", "Khanewal", "Vehari", "Mianwali",
    "Jhelum", "Wah Cantt", "Attock", "Bahawalnagar", "Muzaffargarh", "Swat (Mingora)", "Kohat", "Gilgit"
  ].sort();

  var PLACEHOLDER = "images/placeholder.svg";

  // ---------- Images: fall back to placeholder until real photos are added ----------
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () {
      if (img.src.indexOf("placeholder.svg") === -1) img.src = PLACEHOLDER;
    });
    if (img.complete && img.naturalWidth === 0) img.src = PLACEHOLDER;
  });

  // ---------- Gallery ----------
  var mainImg = document.getElementById("mainImg");
  document.querySelectorAll("#thumbs button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("#thumbs button").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      mainImg.src = b.getAttribute("data-src");
    });
  });

  // ---------- Demo video: show section only if the file exists ----------
  var vid = document.getElementById("demoVideo");
  if (vid) {
    vid.addEventListener("loadedmetadata", function () { document.getElementById("videoSection").hidden = false; });
  }

  // ---------- Packages ----------
  var pkgList = document.getElementById("pkgList");
  var selected = P.packages[0];
  P.packages.forEach(function (pk, i) {
    var lab = document.createElement("label");
    lab.innerHTML =
      '<input type="radio" name="pkg" value="' + pk.id + '"' + (i === 0 ? " checked" : "") + ">" +
      '<div class="pkg-info"><div class="pkg-name">' + pk.label + "</div>" +
      (pk.tag ? '<div class="pkg-tag">' + pk.tag + "</div>" : "") + "</div>" +
      '<div class="pkg-price">' + kkcRs(pk.price) + (pk.compareAt ? "<s>" + kkcRs(pk.compareAt) + "</s>" : "") + "</div>";
    if (i === 0) lab.classList.add("selected");
    lab.querySelector("input").addEventListener("change", function () {
      selected = pk;
      pkgList.querySelectorAll("label").forEach(function (l) { l.classList.remove("selected"); });
      lab.classList.add("selected");
      renderSummary();
    });
    pkgList.appendChild(lab);
  });

  function renderSummary() {
    document.getElementById("summary").innerHTML =
      "<div><span>" + selected.label + "</span><span>" + kkcRs(selected.price) + "</span></div>" +
      "<div><span>Delivery</span><span>FREE</span></div>" +
      '<div class="total"><span>Total (pay on delivery)</span><span>' + kkcRs(selected.price) + "</span></div>";
  }
  renderSummary();

  var lowest = P.packages[0].price;
  document.getElementById("heroPrice").textContent = kkcRs(lowest);
  document.getElementById("stickyPrice").textContent = kkcRs(lowest);

  // ---------- Cities ----------
  var citySel = document.getElementById("city");
  CITIES.forEach(function (c) {
    var o = document.createElement("option"); o.value = c; o.textContent = c; citySel.appendChild(o);
  });
  var other = document.createElement("option"); other.value = "__other"; other.textContent = "Other city / town";
  citySel.appendChild(other);
  citySel.addEventListener("change", function () {
    document.getElementById("otherCityField").hidden = citySel.value !== "__other";
  });

  // ---------- Sticky bar: show after hero, hide near the form ----------
  var sticky = document.getElementById("stickyBuy");
  var orderSec = document.getElementById("order");
  function onScroll() {
    var y = window.scrollY;
    var formTop = orderSec.getBoundingClientRect().top;
    var formBottom = orderSec.getBoundingClientRect().bottom;
    var nearForm = formTop < window.innerHeight && formBottom > 0;
    sticky.classList.toggle("show", y > 500 && !nearForm);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // ---------- Tracking ----------
  kkcTrack("ViewContent", { content_ids: [P.sku], content_name: P.name, content_type: "product", value: lowest, currency: C.currency });
  var startedCheckout = false;
  document.getElementById("orderForm").addEventListener("focusin", function () {
    if (startedCheckout) return; startedCheckout = true;
    kkcTrack("InitiateCheckout", { content_ids: [P.sku], value: selected.price, currency: C.currency });
  });

  // ---------- Validation ----------
  function normPhone(v) {
    var d = (v || "").replace(/\D/g, "");
    if (d.indexOf("92") === 0 && d.length === 12) d = "0" + d.slice(2);
    if (d.length === 10 && d[0] === "3") d = "0" + d;
    return d;
  }
  function setInvalid(key, bad) {
    var f = document.querySelector('.field[data-f="' + key + '"]');
    if (f) f.classList.toggle("invalid", bad);
    return bad;
  }

  function validate(data) {
    var bad = false, first = null;
    function check(key, cond) { var b = setInvalid(key, !cond); if (b && !first) first = key; bad = bad || b; }
    check("name", data.name.length >= 3 && /[a-zA-Z؀-ۿ]/.test(data.name));
    check("phone", /^03\d{9}$/.test(data.phone));
    check("city", !!citySel.value);
    if (citySel.value === "__other") check("otherCity", data.city.length >= 3);
    else setInvalid("otherCity", false);
    check("address", data.address.length >= 3); // any address is fine, no house/street number required
    if (first) {
      var el = document.querySelector('.field[data-f="' + first + '"] input, .field[data-f="' + first + '"] select, .field[data-f="' + first + '"] textarea');
      if (el) { el.focus(); el.scrollIntoView({ block: "center", behavior: "smooth" }); }
    }
    return !bad;
  }

  ["name", "phone", "address", "otherCity"].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener("input", function () { setInvalid(id, false); });
  });
  citySel.addEventListener("change", function () { setInvalid("city", false); });

  function orderId() {
    var t = new Date();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    return "KKC-" + pad(t.getDate()) + pad(t.getMonth() + 1) + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }

  // ---------- Submit ----------
  var form = document.getElementById("orderForm");
  var btn = document.getElementById("submitBtn");
  var submitting = false;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submitting) return;
    var $ = function (id) { return document.getElementById(id); };
    if (form.querySelector('input[name="website"]').value) return; // bot

    var data = {
      name: $("name").value.trim().replace(/\s+/g, " "),
      phone: normPhone($("phone").value),
      city: citySel.value === "__other" ? $("otherCity").value.trim() : citySel.value,
      address: $("address").value.trim().replace(/\s+/g, " ")
    };
    if (!validate(data)) return;

    // Simple duplicate guard: same phone within 10 minutes
    try {
      var last = JSON.parse(localStorage.getItem("kkc_last") || "null");
      if (last && last.phone === data.phone && Date.now() - last.t < 10 * 60 * 1000) {
        sessionStorage.setItem("kkc_order", JSON.stringify(last.order));
        location.href = "thank-you.html";
        return;
      }
    } catch (err) {}

    submitting = true; btn.disabled = true; btn.textContent = "Placing your order…";

    var order = {
      orderId: orderId(),
      createdAt: new Date().toISOString(),
      name: data.name,
      phone: data.phone,
      city: data.city,
      address: data.address,
      sku: P.sku,
      product: P.name,
      package: selected.label,
      qty: selected.qty,
      total: selected.price,
      page: location.href.split("#")[0],
      source: new URLSearchParams(location.search).get("utm_source") || "",
      campaign: new URLSearchParams(location.search).get("utm_campaign") || ""
    };

    kkcTrack("Purchase", { content_ids: [P.sku], content_type: "product", num_items: selected.qty, value: selected.price, currency: C.currency }, { eventID: order.orderId });

    function done() {
      try {
        sessionStorage.setItem("kkc_order", JSON.stringify(order));
        localStorage.setItem("kkc_last", JSON.stringify({ phone: order.phone, t: Date.now(), order: order }));
      } catch (err) {}
      location.href = "thank-you.html";
    }

    var sends = [];

    // 1) Google Form → Sheet "Kaam Ki Cheez - Website Orders"
    if (C.orderForm && C.orderForm.action) {
      var F = C.orderForm.fields, body = new URLSearchParams();
      body.append(F.orderId, order.orderId);
      body.append(F.name, order.name);
      body.append(F.phone, "'" + order.phone); // keep the leading 0 in Sheets
      body.append(F.city, order.city);
      body.append(F.address, order.address);
      body.append(F.package, order.package + " (" + order.product + ")");
      body.append(F.total, String(order.total));
      body.append(F.source, [order.source, order.campaign].filter(Boolean).join(" / ") || "direct");
      sends.push(fetch(C.orderForm.action, { method: "POST", mode: "no-cors", body: body, keepalive: true }).catch(function () {}));
    }

    // 2) Optional Apps Script endpoint (text/plain avoids a CORS preflight)
    if (C.orderEndpoint) {
      sends.push(fetch(C.orderEndpoint, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(order) }).catch(function () {}));
    }

    if (!sends.length) { done(); return; }
    var timer = setTimeout(done, 6000); // never leave the customer stuck
    Promise.all(sends).then(function () { clearTimeout(timer); done(); });
  });
})();
