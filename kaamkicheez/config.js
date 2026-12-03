/* ============================================================
   KAAM KI CHEEZ — store settings
   Change values here only. Every page reads from this file.
   ============================================================ */
window.KKC = {
  storeName: "Kaam Ki Cheez",

  // WhatsApp Business number in international format (no +, no spaces)
  whatsapp: "923124993886",
  whatsappDisplay: "0312-4993886",

  // Paste your Google Apps Script Web App URL here (see README step 2).
  // Leave empty and orders will still go through WhatsApp only.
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
