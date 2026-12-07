const SPREADSHEET_ID = '1fweZWgXR5AgWMhJrLykA4OTpE4AyfqE6AWNLOGKkr2Q';
const SHEET_NAME = 'reviews';
const HEADERS = ['review_id', 'user_id', 'movie_id', 'movie_title', 'rating', 'review', 'created_at', 'nickname'];


function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  // 기존 시트에 nickname 헤더(H1)가 없으면 자동으로 추가
  if (String(sheet.getRange(1, HEADERS.length).getValue() || '').trim() === '') {
    sheet.getRange(1, HEADERS.length).setValue('nickname');
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function rowToReview_(row) {
  return {
    review_id: String(row[0] || ''),
    user_id: String(row[1] || ''),
    movie_id: String(row[2] || ''),
    movie_title: String(row[3] || ''),
    rating: Number(row[4]) || 0,
    review: String(row[5] || ''),
    created_at: row[6] instanceof Date ? row[6].toISOString() : String(row[6] || ''),
    nickname: String(row[7] || '')
  };
}
function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'list';
  if (action !== 'list') return json_({ success: false, message: 'Unknown action' });
  const sheet = getSheet_();
  const values = sheet.getDataRange().getValues();
  const reviews = values.slice(1)
    .filter(row => row[0] !== '' && row[0] != null)
    .map(rowToReview_);
  return json_({ success: true, reviews: reviews });
}
function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ success: false, message: 'Invalid JSON' });
  }
  const action = data.action;
  const review = data.review || {};
  const reviewId = String(review.review_id || '').trim();
  if (!['create', 'update', 'delete'].includes(action)) {
    return json_({ success: false, message: 'Unknown action' });
  }
  if (!reviewId) return json_({ success: false, message: 'review_id is required' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    const lastRow = sheet.getLastRow();
    let foundRow = 0;
    if (lastRow >= 2) {
      const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === reviewId) { foundRow = i + 2; break; }
      }
    }
    if (action === 'delete') {
      if (foundRow) sheet.deleteRow(foundRow);
      return json_({ success: true, action: 'delete', review_id: reviewId, deleted: !!foundRow });
    }
    const row = [
      reviewId,
      String(review.user_id || ''),
      String(review.movie_id || ''),
      String(review.movie_title || ''),
      Number(review.rating) || 0,
      String(review.review || ''),
      String(review.created_at || new Date().toISOString()),
      String(review.nickname || '')
    ];
    if (foundRow) sheet.getRange(foundRow, 1, 1, HEADERS.length).setValues([row]);
    else sheet.appendRow(row);
    return json_({ success: true, action: action, review_id: reviewId });
  } finally {
    lock.releaseLock();
  }
}
