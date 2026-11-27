/**
 * GOOGLE APPS SCRIPT CODE (Direct to Google Sheets / Excel Webhook)
 * 
 * Instructions:
 * 1. Open Google Sheets (https://sheets.new)
 * 2. In the first row (A1 to H1), write these column headers:
 *    Timestamp | Full Name | District | WhatsApp Number | Current Skills | Future Work Interest | Referral Source (How did you know about GVI?) | Additional Skills & Ideas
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
    var district = e.parameter.district || "";
    var whatsapp = e.parameter.whatsapp || "";
    var skills = e.parameter.skills || "";
    var future_work = e.parameter.future_work || "";
    var referral_source = e.parameter.referral_source || "";
    var additional_skills = e.parameter.additional_skills || "";
    var timestamp = new Date();

    // Append new row into the sheet in exact column order
    sheet.appendRow([
      timestamp,
      name,
      district,
      whatsapp,
      skills,
      future_work,
      referral_source,
      additional_skills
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
