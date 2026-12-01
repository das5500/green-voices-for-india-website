/**
 * GOOGLE APPS SCRIPT FOR GVI MEMBER SUBMISSIONS
 * Sheet URL: https://docs.google.com/spreadsheets/d/1lhodYvDMtFpOmsyC_ruyTwhimqlpEyqpOYFaI2pu03c/edit
 * 
 * Instructions:
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1lhodYvDMtFpOmsyC_ruyTwhimqlpEyqpOYFaI2pu03c/edit
 * 2. Ensure the sheet/tab at the bottom is named "Responses" (or the first sheet).
 * 3. Make sure Row 1 has headers: Timestamp | Full Name | Email Address | Phone / WhatsApp | District | Source | Queries
 * 4. Click Extensions > Apps Script in Google Sheets top menu.
 * 5. Replace all code in Code.gs with this file's code.
 * 6. Click "Deploy" (top right) > "New deployment" > Select type "Web app"
 * 7. Set:
 *    - Description: "GVI Members Webhook"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone" (VERY IMPORTANT)
 * 8. Click "Deploy", authorize permissions, copy the Web App URL (ends with /exec).
 * 9. Paste that URL into `assets/js/main.js` inside `SCRIPT_URL = '...'`
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Responses") || ss.getSheets()[0];
    
    var data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else if (e.parameter) {
      data = e.parameter;
    }

    sheet.appendRow([
      new Date(),
      data.fullName || data.name || "",
      data.email || "",
      data.phone || "",
      data.district || "",
      data.source || data.referral_source || "",
      data.queries || data.questions || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success", "status": "recorded" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Allows fetching submissions directly via GET request for Admin Panel
function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("Responses") || ss.getSheets()[0];
    var rows = sheet.getDataRange().getValues();
    var records = [];

    for (var i = 1; i < rows.length; i++) {
      var row = rows[i];
      records.push({
        timestamp: row[0],
        fullName: row[1],
        email: row[2],
        phone: row[3],
        district: row[4],
        source: row[5],
        queries: row[6]
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success", "data": records }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
