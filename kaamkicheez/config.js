/* ============================================================
   KAAM KI CHEEZ — store settings
   Change values here only. Every page reads from this file.
   ============================================================ */
window.KKC = {
  storeName: "Kaam Ki Cheez",

  // WhatsApp Business number in international format (no +, no spaces)
  whatsapp: "923124993886",
  whatsappDisplay: "0312-4993886",

  // Orders are saved through this Google Form into the Sheet
  // "Kaam Ki Cheez - Website Orders" (Google Drive). No script or permission popup needed.
  orderForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLScw195IM4v0JEK2cSk3PuQa8ps-n8dMv9niQTSEK9mTox3vsQ/formResponse",
    fields: {
      orderId: "entry.1802394033",
      name:    "entry.1896462607",
      phone:   "entry.2027485748",
      city:    "entry.1888217380",
      address: "entry.2009979798",
      package: "entry.666656252",
      total:   "entry.616415152",
      source:  "entry.810312790"
    }
  },

  // Optional: Google Apps Script Web App URL (old method, see README). Leave empty.
  orderEndpoint: "",

  // Paste your Meta (Facebook) Pixel ID here (see README step 3).
  // Leave empty to turn tracking off.
  metaPixelId: "1494000882873805", // "Kaam Ki Cheez Pixel" in Meta Events Manager

  currency: "PKR",

  // All products in the shop. Each product page sets window.KKC_PAGE to one of these keys.
  // compareAt = honest "bought separately" price only. Never put a fake "was" price.
  products: {
    lint: {
      sku: "KKC-LINT-01",
      name: "Rechargeable Lint Remover",
      url: "/",
      image: "images/product-1.jpg",
      blurb: "Sweaters, shawls aur kambal se roein seconds mein saaf.",
      packages: [
        { id: "single", label: "1 Lint Remover", qty: 1, price: 1799, compareAt: null, tag: "" },
        { id: "double", label: "2 Lint Removers", qty: 2, price: 2999, compareAt: 3598, tag: "Best value · save Rs 599" }
      ]
    },
    vacuum: {
      sku: "KKC-VAC-01",
      name: "3-in-1 Portable Vacuum Cleaner",
      url: "/vacuum-cleaner",
      image: "images/vacuum-1.jpg",
      blurb: "Car, sofa, keyboard: cordless suction aur blower, aik hi machine.",
      packages: [
        { id: "single", label: "1 Vacuum Cleaner", qty: 1, price: 1699, compareAt: null, tag: "" }
      ]
    },
    light: {
      sku: "KKC-LIGHT-01",
      name: "Motion Sensor LED Light",
      url: "/motion-sensor-light",
      image: "images/light-1.jpg",
      blurb: "Almari, seedhiyan, kitchen: harkat par khud jal jati hai. No wiring.",
      packages: [
        { id: "single", label: "1 Sensor Light", qty: 1, price: 1399, compareAt: null, tag: "" },
        { id: "double", label: "2 Sensor Lights", qty: 2, price: 2399, compareAt: 2798, tag: "Best value · save Rs 399" }
      ]
    },
    soap: {
      sku: "KKC-SOAP-01",
      name: "Stainless Steel Soap Dispenser",
      url: "/soap-dispenser",
      image: "images/soap-1.jpg",
      blurb: "Kitchen aur washroom ke liye steel ka premium soap dispenser. Rust-proof.",
      packages: [
        { id: "single", label: "1 Soap Dispenser", qty: 1, price: 1299, compareAt: null, tag: "" },
        { id: "double", label: "2 Soap Dispensers", qty: 2, price: 2299, compareAt: 2598, tag: "Kitchen + washroom · save Rs 299" }
      ]
    }
  },

  // Order products appear in on the Shop page and "more products" sections
  shopOrder: ["light", "soap", "vacuum", "lint"],

  deliveryText: "Free delivery all over Pakistan · 3–5 working days",
};

// Backwards compatible: the homepage is the lint remover page.
window.KKC.product = window.KKC.products.lint;
