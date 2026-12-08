// Google Apps Script: saves waitlist signups into the Google Sheet it is attached to.
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(["Time", "Email", "Area", "Page"]);
    var email = String((e.parameter.email || "")).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ContentService.createTextOutput("bad");
    var emails = sheet.getLastRow() > 1 ? sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues().flat() : [];
    if (emails.indexOf(email) === -1) {
      sheet.appendRow([new Date(), email, e.parameter.area || "", e.parameter.source || ""]);
    }
    return ContentService.createTextOutput("ok");
  } finally { lock.releaseLock(); }
}
