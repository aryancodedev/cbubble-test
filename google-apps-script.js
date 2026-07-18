/**
 * Cbubble Waitlist — Google Apps Script
 * 
 * SETUP INSTRUCTIONS:
 * 
 * 1. Go to https://sheets.google.com and create a new Google Sheet.
 * 
 * 2. Name the sheet "Waitlist Responses" (or any name you like).
 * 
 * 3. In Row 1, add these column headers:
 *    A1: Response ID
 *    B1: Timestamp
 *    C1: Full Name
 *    D1: Location
 *    E1: Cosmetic Usage Frequency
 *    F1: Purchase Preference
 *    G1: WhatsApp Number
 *    H1: Email Address
 * 
 * 4. Go to Extensions → Apps Script.
 * 
 * 5. Delete any existing code and paste this entire file.
 * 
 * 6. Replace the SPREADSHEET_ID below with your Google Sheet's ID.
 *    (The ID is the long string in your sheet's URL:
 *     https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit)
 * 
 * 7. Click Deploy → New Deployment.
 * 
 * 8. Select Type: Web app.
 *    - Description: "Cbubble Waitlist"
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 
 * 9. Click Deploy, authorize, and copy the Web app URL.
 * 
 * 10. Paste that URL into your React app's useSubmitForm.js file
 *     (replace 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE').
 */

const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
const SHEET_NAME = 'Sheet1'; // Change if your sheet tab has a different name

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return ContentService.createTextOutput(
        JSON.stringify({ status: 'error', message: 'Sheet not found' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.responseId || '',
      data.timestamp || new Date().toISOString(),
      data.fullName || '',
      data.location || '',
      data.usage || '',
      data.preference || '',
      data.whatsapp || '',
      data.email || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success', message: 'Response recorded' })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ok', message: 'Cbubble Waitlist API is running.' })
  ).setMimeType(ContentService.MimeType.JSON);
}
