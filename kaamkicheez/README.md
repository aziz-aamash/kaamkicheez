# Kaam Ki Cheez: store website

A simple static site: one product page with a cash-on-delivery order form, a thank-you page with WhatsApp confirmation, and contact/returns/privacy pages. No framework, no build step. Hosted free on Vercel.

## How an order flows

1. The customer fills in the form (name, phone, city, address).
2. The order is saved to your **Google Sheet** (via Apps Script, step 2) and the Meta Pixel records a **Purchase**.
3. The thank-you page shows a big **"Confirm on WhatsApp"** button with the full order pre-written. When the customer taps Send, you get the order on **0312-4993886**, and that's your confirmation.
4. You place the order on Markaz, then update the **Status** column in the sheet.

> Even if the Google Sheet isn't set up yet, orders still reach you through the WhatsApp button.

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

## Step 2: Google Sheet for orders (10 min, free)

1. Create a new Google Sheet named **Kaam Ki Cheez Orders**.
2. **Extensions → Apps Script**. Delete what's there and paste everything from `apps-script/Code.gs`.
3. Optional: set `NOTIFY_EMAIL` to your Gmail for an email on every order.
4. **Deploy → New deployment → type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Authorize when asked, then copy the **Web app URL** (ends in `/exec`).
6. Paste it into `config.js` → `orderEndpoint: "https://script.google.com/macros/s/…/exec"`.
7. Test: open the URL in a browser. It should say `"Order endpoint is live."`

The sheet creates an **Orders** tab with a Status dropdown: New → Confirmed → Placed on Markaz → Shipped → Delivered / Returned / Cancelled / Fake.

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
