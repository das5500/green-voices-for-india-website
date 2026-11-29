/**
 * GOOGLE APPS SCRIPT CODE (Direct to Google Sheets / Excel Webhook)
 * 
 * Instructions:
 * 1. Open Google Sheets (https://sheets.new)
 * 2. In the first row (A1 to G1), write these column headers:
 *    Timestamp | Full Name | Email Address | Phone / WhatsApp | District / City | Referral Source (How heard about GVI) | Questions / Message
 * 
 * 3. In Google Sheets top menu, click: Extensions > Apps Script
 * 4. Delete any code in Code.gs, paste this entire file's content into Code.gs
 * 5. Click "Deploy" (top right button) > "New deployment"
 * 6. Select type: "Web app"
 * 7. Set:
 *    - Description: "GVI Member Enrollment Webhook"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone" (IMPORTANT!)
 * 8. Click "Deploy", Authorize access with your Google account.
 * 9. Copy the "Web app URL" (looks like: https://script.google.com/macros/s/.../exec)
 * 10. Open `assets/js/main.js` and paste that URL into `const SCRIPT_URL = '...'` (Line ~247)
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Extract parameters sent by the website form
    var name = e.parameter.name || "";
    var email = e.parameter.email || "";
    var phone = e.parameter.phone || "";
    var district = e.parameter.district || "";
    var referral_source = e.parameter.referral_source || "";
    var questions = e.parameter.questions || "";
    var timestamp = new Date();

    // Append new row into the sheet in exact column order
    sheet.appendRow([
      timestamp,
      name,
      email,
      phone,
      district,
      referral_source,
      questions
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
