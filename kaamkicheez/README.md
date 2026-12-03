# Kaam Ki Cheez: store website

A simple static site: one product page with a cash-on-delivery order form, a thank-you page with WhatsApp confirmation, and contact/returns/privacy pages. No framework, no build step. Hosted free on Vercel.

## How an order flows

1. The customer fills in the form (name, phone, city, address).
2. The order is saved to your **Google Sheet** (via the Google Form, step 2) and the Meta Pixel records a **Purchase**.
3. The thank-you page shows a big **"Confirm on WhatsApp"** button with the full order pre-written. When the customer taps Send, you get the order on **0312-4993886**, and that's your confirmation.
4. You place the order on Markaz, then update the **Status** column in the sheet.

> Orders also reach you through the WhatsApp button, so you have two copies of every confirmed order.

## Files

| File | What it is |
|---|---|
| `config.js` | **The only file you normally edit.** WhatsApp number, prices, Sheet URL, Pixel ID |
| `index.html` | Product page + order form |
| `thank-you.html` | After-order page with WhatsApp confirmation |
| `contact.html`, `returns.html`, `privacy.html` | Policy pages (Meta checks these before approving ads) |
| `app.js`, `common.js`, `styles.css` | Logic and design |
| `apps-script/Code.gs` | Google Sheet order receiver |
| `images/` | Product photos go here (also the site logo + favicon) |
| `brand/` | Logo files for everywhere else, see below |

## Logo files (`brand/`)

| File | Use it for |
|---|---|
| `logo-profile-1080.png` | Instagram, Facebook page and WhatsApp Business profile picture (safe for circle crop) |
| `logo-horizontal.png` / `logo.svg` | Light backgrounds: invoices, posts, ad end-screens |
| `logo-white.svg` | Dark backgrounds |
| `logo-stacked.png` / `logo-stacked.svg` | With tagline "Har Ghar Ki Zaroorat": stickers, packaging inserts, flyers |
| `logo-mark-512.png` / `logo-mark.svg` | Icon only: app icon, small spaces, watermark on product photos |

Brand colours: green `#1f7a4d`, dark green `#155c39`, yellow `#f4b740`, text `#1d2320`. Font: Poppins (Bold).

---

## Step 1: Add product photos

Put these files in `images/` (square, ~1000×1000, JPG):

- `product-1.jpg` … `product-6.jpg`: **added** (from the Markaz supplier listing). Swap in your own photos from the test order when you can, since real photos convert better
- `before-after.jpg`: **added** (crop from the supplier image). Replace with your own before/after shot later
- `demo.mp4` (optional): a short phone video. The "How it works" section appears automatically when this file exists.

Until then, a placeholder picture shows.

## Step 2: Google Sheet for orders ✅ (done with a Google Form)

Orders are saved through the Google Form **"Kaam Ki Cheez Orders"** into the Sheet **"Kaam Ki Cheez - Website Orders"** (both in your Google Drive). No script, no permission popup.

- The form's link and field IDs are in `config.js` → `orderForm`. Don't change the form's questions, or the IDs will break.
- In the Sheet you can add your own columns **to the right** of the form columns (e.g. Status, Markaz order #, Tracking). The form never overwrites them.
- Keep the form **published**, with responders set to "Anyone with the link".

*(The old Apps Script method in `apps-script/` still works if you ever want it. Set `orderEndpoint` in `config.js`.)*

## Step 3: Meta Pixel

1. Meta Business Suite → **Events Manager → Connect data → Web → Meta Pixel**. Name it "Kaam Ki Cheez".
2. Copy the **Pixel ID** (a long number).
3. Paste it into `config.js` → `metaPixelId: "1234567890"`.

Events sent: `PageView`, `ViewContent`, `InitiateCheckout` (form tapped), `Purchase` (order placed, with value in PKR).

## Step 4: Deploy on Vercel

**Easiest:** push this folder to a GitHub repo → vercel.com → **Add New Project** → import the repo → Deploy. No settings needed (it's static).

**Or with the CLI:** `npm i -g vercel` → `cd kaamkicheez` → `vercel --prod`.

## Step 5: Domain

`kaamkicheez.com` was **not registered** when checked (3 Dec 2026). Buy it from any registrar, then in Vercel: **Project → Settings → Domains → add kaamkicheez.com** and follow the DNS instructions.

## Before running ads: checklist

- [ ] Real product photos uploaded (no placeholder visible)
- [ ] Test order placed on your own site → appears in Google Sheet → WhatsApp button works
- [ ] Pixel shows events in Events Manager → Test Events
- [ ] Read the returns policy and make sure you're OK with it
- [ ] Product claims match the real product from your test order (battery, blades, what's in the box)

## Changing price or adding a product

Prices and packages are in `config.js` → `product.packages`. Only use `compareAt` for an honest "bought separately" price, never a made-up "was" price.
