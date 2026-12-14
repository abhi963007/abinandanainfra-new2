// Abinandana Infra: receives website leads, adds them to this Sheet and emails an alert.
// Setup steps: see SETUP.md in this folder.
const NOTIFY_EMAIL = 'info@abinandanainfra.com';

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || data.secret !== secret) return reply({ ok: false });

    const type = data.type === 'newsletter' ? 'newsletter' : 'contacts';
    const columns = type === 'newsletter'
      ? ['createdAt', 'email']
      : ['createdAt', 'firstName', 'lastName', 'phone', 'email', 'interest', 'message'];

    lock.waitLock(10000);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName(type);
    if (!sheet) {
      sheet = book.insertSheet(type);
      sheet.appendRow(columns);
    }
    sheet.appendRow(columns.map((key) => safeCell(data.entry[key])));
    SpreadsheetApp.flush();

    // The lead is already saved, so a mail failure must not report an error.
    try {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        type === 'newsletter' ? 'New property alert signup' : 'New website enquiry',
        columns.map((key) => key + ': ' + (data.entry[key] || '')).join('\n'),
      );
    } catch (mailError) {
      console.error(mailError);
    }
    return reply({ ok: true });
  } catch (error) {
    console.error(error);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

// Stops visitor text from running as a spreadsheet formula (also keeps "+91..." as text).
function safeCell(value) {
  const text = String(value || '');
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
