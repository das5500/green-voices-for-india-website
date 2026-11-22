/**
 * GOOGLE APPS SCRIPT CODE (Direct to Google Sheets / Excel Webhook)
 * 
 * Instructions:
 * 1. Open Google Sheets (https://sheets.new)
 * 2. Name your columns in the first row (A1 to F1):
 *    Timestamp | Full Name | Age | Location | Contact Number | Email Address | Why Join GVI
 * 3. In Google Sheets top menu, click: Extensions > Apps Script
 * 4. Delete any code in Code.gs, paste this entire file's content into Code.gs
 * 5. Click "Deploy" (top right button) > "New deployment"
 * 6. Select type: "Web app"
 * 7. Set:
 *    - Description: "GVI Website Form Webhook"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone" (IMPORTANT!)
 * 8. Click "Deploy", Authorize access with your Google account.
 * 9. Copy the "Web app URL" (looks like: https://script.google.com/macros/s/.../exec)
 * 10. Open `assets/js/main.js` and paste that URL into `const SCRIPT_URL = '...'`
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var name = e.parameter.name || "";
    var age = e.parameter.age || "";
    var location = e.parameter.location || "";
    var phone = e.parameter.phone || "";
    var email = e.parameter.email || "";
    var reason = e.parameter.reason || "";
    var timestamp = new Date();

    // Append new row into the sheet
    sheet.appendRow([timestamp, name, age, location, phone, email, reason]);

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
