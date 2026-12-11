/**
 * Subhashana & Shashini — Wedding RSVP & Wishes
 * Google Apps Script web app that saves form submissions to Google Sheets.
 *
 * Sheets are created automatically (with headers) on the first submission,
 * or right away if you run the `setup` function once from the editor.
 */

const SPREADSHEET_ID = '129uJM5aEskdaFGpUiPU4UmvheJBvSOopC0LmxzxHKw0';

const SHEETS = {
  RSVP: {
    name: 'RSVP',
    headers: ['Timestamp', 'Invited As', 'Full Name', 'Number of Guests', 'Invitation Link'],
    row: (p) => [new Date(), p.invitedAs, p.fullName, Number(p.guests) || p.guests, p.link],
    widths: [170, 200, 220, 140, 340],
  },
  WISHES: {
    name: 'Wishes',
    headers: ['Timestamp', 'Invited As', 'Name', 'Message'],
    row: (p) => [new Date(), p.invitedAs, p.name, p.message],
    widths: [170, 200, 200, 520],
  },
};

// Older front-end versions sent "WISH"
const ALIASES = { WISH: 'WISHES', WISHES: 'WISHES', RSVP: 'RSVP' };

/* ------------------------------------------------------------ endpoints */

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    const payload = parsePayload_(e);
    const key = ALIASES[String(payload.sheet || '').toUpperCase()];
    if (!key) {
      return jsonResponse_({ ok: false, error: 'Invalid sheet. Use RSVP or WISHES.' });
    }

    const config = SHEETS[key];
    const clean = sanitize_(payload);
    const sheet = getOrCreateSheet_(SpreadsheetApp.openById(SPREADSHEET_ID), config);
    sheet.appendRow(config.row(clean));

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    try { lock.releaseLock(); } catch (_e) {}
  }
}

function doGet() {
  return jsonResponse_({ ok: true, message: 'Wedding RSVP & Wishes endpoint is running.' });
}

/** Run once from the Apps Script editor to create both sheets immediately. */
function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach((k) => getOrCreateSheet_(ss, SHEETS[k]));
}

/* -------------------------------------------------------------- helpers */

function getOrCreateSheet_(ss, config) {
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) sheet = ss.insertSheet(config.name);

  const width = config.headers.length;
  const firstRow = sheet.getRange(1, 1, 1, width).getValues()[0];
  const hasHeaders = firstRow.join('') !== '';

  if (!hasHeaders) {
    if (sheet.getLastRow() > 0) sheet.insertRowBefore(1);
    const header = sheet.getRange(1, 1, 1, width);
    header
      .setValues([config.headers])
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground('#b85c74')
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle');
    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 32);
    config.widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));
    const bodyRows = sheet.getMaxRows() - 1;
    if (bodyRows > 0) {
      sheet.getRange(2, 1, bodyRows, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
      sheet.getRange(2, 1, bodyRows, width).setWrap(true).setVerticalAlignment('top');
    }
  }
  return sheet;
}

/** Trim values, cap length and stop spreadsheet formula injection. */
function sanitize_(payload) {
  const out = {};
  Object.keys(payload).forEach((k) => {
    let v = String(payload[k] == null ? '' : payload[k]).trim().slice(0, 2000);
    if (/^[=+\-@]/.test(v) && isNaN(Number(v))) v = "'" + v;
    out[k] = v;
  });
  return out;
}

function parsePayload_(e) {
  const params = e && e.parameter ? e.parameter : {};
  if (Object.keys(params).length > 0) return params;

  const contents = e && e.postData && e.postData.contents ? e.postData.contents : '';
  if (!contents) return {};

  try {
    return JSON.parse(contents);
  } catch (_error) {
    return parseQueryString_(contents);
  }
}

function parseQueryString_(query) {
  const out = {};
  String(query).split('&').forEach((part) => {
    if (!part) return;
    const idx = part.indexOf('=');
    const rawKey = idx >= 0 ? part.slice(0, idx) : part;
    const rawValue = idx >= 0 ? part.slice(idx + 1) : '';
    out[decodeURIComponent(rawKey.replace(/\+/g, ' '))] = decodeURIComponent(rawValue.replace(/\+/g, ' '));
  });
  return out;
}

function jsonResponse_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
