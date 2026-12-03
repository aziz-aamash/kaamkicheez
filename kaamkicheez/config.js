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

  // Product on sale right now
  product: {
    sku: "KKC-LINT-01",
    name: "Rechargeable Lint Remover",
    packages: [
      // compareAt = honest "bought separately" price only. Never put a fake "was" price.
      { id: "single", label: "1 Lint Remover", qty: 1, price: 1799, compareAt: null, tag: "" },
      { id: "double", label: "2 Lint Removers", qty: 2, price: 2999, compareAt: 3598, tag: "Best value · save Rs 599" }
    ]
  },

  deliveryText: "Free delivery all over Pakistan · 3–5 working days",
};
