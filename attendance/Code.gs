/**
 * Saves the attendance of the ASU Developers' Guild in this Google Sheet.
 * The scanner page of the website (/scan/) sends the records here.
 * See README.md in this folder for the setup.
 */

const HEADERS = ['Date', 'Event', 'Code', 'Name', 'Time in', 'Method', 'Officer'];
const MAX_RECORDS = 500;

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Attendance')
    .addItem('Get the scanner link', 'showScannerLink')
    .addItem('Block all old scanner links', 'changeKey')
    .addToUi();
}

/** Asks for the web app URL, then shows the private link that connects a phone. */
function showScannerLink() {
  const ui = SpreadsheetApp.getUi();
  const answer = ui.prompt('Scanner link', 'Paste the Web app URL. It ends with /exec.', ui.ButtonSet.OK_CANCEL);
  if (answer.getSelectedButton() !== ui.Button.OK) return;
  const url = answer.getResponseText().trim();
  if (!/^https:\/\/script\.google\.com\/\S+\/exec$/.test(url)) {
    ui.alert('This is not a Web app URL. It must start with https://script.google.com/ and end with /exec.');
    return;
  }
  recordsSheet();
  summarySheet();
  const link = 'https://devguild-asu.github.io/DevGuild-Website/scan/#connect=' + encodeURIComponent(url) + '&key=' + getKey();
  ui.alert('Send this link only to officers', 'Open it once on each phone that scans:\n\n' + link, ui.ButtonSet.OK);
}

/** Use this when a link went to a wrong person. Each officer then needs the new link. */
function changeKey() {
  PropertiesService.getScriptProperties().deleteProperty('KEY');
  getKey();
  SpreadsheetApp.getUi().alert('The old links do not work now. Use "Get the scanner link" to make a new one.');
}

function getKey() {
  const properties = PropertiesService.getScriptProperties();
  let key = properties.getProperty('KEY');
  if (!key) {
    key = Utilities.getUuid().replace(/-/g, '');
    properties.setProperty('KEY', key);
  }
  return key;
}

function recordsSheet() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = file.getSheetByName('Records');
  if (!sheet) {
    sheet = file.insertSheet('Records');
    // Plain text, so that Google Sheets does not change the dates and times.
    sheet.getRange(1, 1, sheet.getMaxRows(), HEADERS.length).setNumberFormat('@');
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** One row for each member and one column for each event. A 1 means present. */
function summarySheet() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  if (file.getSheetByName('Summary')) return;
  file.insertSheet('Summary').getRange('A1').setFormula(
    '=IF(COUNTA(Records!C2:C)=0, "No attendance yet", QUERY(Records!A:G, "select D, count(C) where C starts with \'DG-\' group by D pivot A, B", 1))',
  );
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

/** Removes what Google Sheets could read as a formula, and limits the length. */
function clean(value) {
  return String(value).replace(/[\u0000-\u001f]/g, ' ').replace(/^[\s=+\-@']+/, '').trim().slice(0, 80);
}

function isValid(record) {
  return record && /^\d{4}-\d{2}-\d{2}$/.test(record.date) && /^DG-\d{4}$/.test(record.code) &&
    /^\d{2}:\d{2}$/.test(record.time) && ['QR', 'Manual'].includes(record.method) &&
    clean(record.event) !== '' && clean(record.name) !== '';
}

/**
 * Saves new records, then returns all records of the date.
 * Body: { key, date, records: [{ date, event, code, name, time, method, officer, removed }] }
 */
function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (error) {
    return reply({ error: 'bad-request' });
  }
  if (!body || body.key !== getKey()) return reply({ error: 'wrong-key' });
  if (!Array.isArray(body.records) || body.records.length > MAX_RECORDS || !body.records.every(isValid)) {
    return reply({ error: 'bad-request' });
  }

  // Two phones can send at the same time.
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return reply({ error: 'busy' });
  try {
    const sheet = recordsSheet();
    const last = sheet.getLastRow();
    const rows = last > 1 ? sheet.getRange(2, 1, last - 1, HEADERS.length).getDisplayValues() : [];
    let added = [];

    for (const record of body.records) {
      const row = [record.date, clean(record.event), record.code, clean(record.name), record.time, record.method, clean(record.officer || '')];
      const same = (other) => other[0] === row[0] && other[1] === row[1] && other[2] === row[2];
      if (record.removed) {
        for (let i = rows.length - 1; i >= 0; i--) {
          if (!same(rows[i])) continue;
          sheet.deleteRow(i + 2);
          rows.splice(i, 1);
        }
        added = added.filter((other) => !same(other));
      } else if (!rows.some(same) && !added.some(same)) {
        added.push(row);
      }
    }

    if (added.length > 0) {
      const missing = rows.length + 1 + added.length - sheet.getMaxRows();
      if (missing > 0) sheet.insertRowsAfter(sheet.getMaxRows(), missing + 200);
      const range = sheet.getRange(rows.length + 2, 1, added.length, HEADERS.length);
      range.setNumberFormat('@').setValues(added);
      SpreadsheetApp.flush();
    }
    const records = rows.concat(added)
      .filter((row) => row[0] === body.date)
      .map(([date, event, code, name, time, method, officer]) => ({ date, event, code, name, time, method, officer }));
    return reply({ records });
  } finally {
    lock.releaseLock();
  }
}

/** A person who opens the web app URL in a browser sees only this text. */
function doGet() {
  return ContentService.createTextOutput('The attendance service is on.');
}
