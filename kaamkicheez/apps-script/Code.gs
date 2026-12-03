/**
 * Kaam Ki Cheez: order receiver (Google Apps Script)
 * Saves every website order into the "Orders" sheet and emails you a copy.
 * Setup: see README.md, step 2. Works as a standalone script (uses SPREADSHEET_ID)
 * or bound to the sheet (leave SPREADSHEET_ID empty).
 */

var SPREADSHEET_ID = "1BlmYFhZi2uIgcsAG1tnTJiBLxTbHYMfRMfo91IQKP9g"; // "Kaam Ki Cheez Orders" sheet
var SHEET_NAME = "Orders";
var NOTIFY_EMAIL = ""; // optional: your email for an order alert, e.g. "you@gmail.com"

var HEADERS = [
  "Received at", "Order ID", "Status", "Name", "Phone", "City", "Address",
  "Product", "Package", "Qty", "Total (PKR)", "WhatsApp confirmed?", "Markaz order #",
  "Courier / tracking", "Notes", "UTM source", "UTM campaign", "Page"
];

// Run this once from the editor to create the Orders tab and approve permissions
function setup() {
  getSheet_();
}

function getSheet_() {
  var ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#e7f4ec");
    // Status dropdown
    var rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(["New", "Confirmed", "Placed on Markaz", "Shipped", "Delivered", "Returned", "Cancelled", "Fake / no answer"], true)
      .build();
    sh.getRange("C2:C").setDataValidation(rule);
  }
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var o = JSON.parse(e.postData.contents);

    // basic sanity checks
    if (!o.orderId || !o.phone || !o.name) return json_({ ok: false, error: "missing fields" });

    var sh = getSheet_();

    // ignore exact duplicates (same order ID already saved)
    var ids = sh.getLastRow() > 1 ? sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues().flat() : [];
    if (ids.indexOf(o.orderId) !== -1) return json_({ ok: true, duplicate: true });

    sh.appendRow([
      new Date(), o.orderId, "New", o.name, "'" + o.phone, o.city, o.address,
      o.product, o.package, o.qty, o.total, "", "", "", "", o.source || "", o.campaign || "", o.page || ""
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        "New order " + o.orderId + " - " + o.package + " - Rs " + o.total,
        "Name: " + o.name + "\nPhone: " + o.phone + "\nCity: " + o.city + "\nAddress: " + o.address +
        "\n\nPackage: " + o.package + "\nTotal (COD): Rs " + o.total +
        "\n\nWhatsApp the customer: https://wa.me/92" + String(o.phone).replace(/^0/, "")
      );
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the URL in a browser shows this, so you can check the deployment works
function doGet() {
  return json_({ ok: true, store: "Kaam Ki Cheez", message: "Order endpoint is live." });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
