/**
 * CinePick 리뷰 API (Google Apps Script)
 * 시트: reviews / 열: review_id, user_id, movie_id, movie_title, rating, review, created_at
 *
 * GET  ?action=list                → { ok: true, reviews: [ {review_id, ...}, ... ] }
 * POST (본문: JSON 문자열)
 *   { action: "create" | "update", review: { review_id, user_id, movie_id, movie_title, rating, review, created_at } }
 *       → review_id가 이미 있으면 그 줄을 고치고, 없으면 새 줄 추가 (중복 저장 방지)
 *   { action: "delete", review: { review_id, user_id } }
 *       → review_id와 user_id가 같은 줄 삭제
 *
 * 배포: 배포 → 새 배포 → 유형 "웹 앱" → 실행: 나 / 액세스 권한: 모든 사용자
 * 코드를 고친 뒤에는 "배포 관리 → 수정(연필) → 버전: 새 버전 → 배포"를 해야 같은 URL에 반영된다.
 */
const SPREADSHEET_ID = '1fweZWgXR5AgWMhJrLykA4OTpE4AyfqE6AWNLOGKkr2Q';
const SHEET_NAME = 'reviews';
const HEADERS = ['review_id', 'user_id', 'movie_id', 'movie_title', 'rating', 'review', 'created_at'];

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function readAll_(sh) {
  const values = sh.getDataRange().getValues();
  const head = values.shift().map(String);
  return values
    .filter(r => String(r[0]).trim() !== '')
    .map(r => {
      const o = {};
      head.forEach((h, i) => { o[h] = r[i] instanceof Date ? r[i].toISOString() : r[i]; });
      return o;
    });
}

function findRow_(sh, reviewId) {
  const last = sh.getLastRow();
  if (last < 2) return -1;
  const ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(reviewId)) return i + 2;
  return -1;
}

function doGet(e) {
  try {
    return json_({ ok: true, reviews: readAll_(getSheet_()) });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = String(body.action || '');
    const r = body.review || {};
    if (!r.review_id) return json_({ ok: false, error: 'review_id가 없어요' });
    const sh = getSheet_();
    const row = findRow_(sh, r.review_id);

    if (action === 'delete') {
      if (row > 0) {
        const owner = String(sh.getRange(row, 2).getValue());
        if (!r.user_id || owner === String(r.user_id)) sh.deleteRow(row);
        else return json_({ ok: false, error: '작성자만 삭제할 수 있어요' });
      }
      return json_({ ok: true, action: 'delete', review_id: r.review_id });
    }

    if (action === 'create' || action === 'update' || action === 'upsert') {
      const values = [[
        String(r.review_id), String(r.user_id || ''), String(r.movie_id || ''), String(r.movie_title || ''),
        Number(r.rating) || 0, String(r.review || ''), String(r.created_at || new Date().toISOString()),
      ]];
      if (row > 0) {
        const owner = String(sh.getRange(row, 2).getValue());
        if (owner && r.user_id && owner !== String(r.user_id)) return json_({ ok: false, error: '작성자만 수정할 수 있어요' });
        const first = sh.getRange(row, 7).getValue(); // 처음 작성 시각 유지
        if (first) values[0][6] = first instanceof Date ? first.toISOString() : String(first);
        sh.getRange(row, 1, 1, HEADERS.length).setValues(values);
      } else {
        sh.appendRow(values[0]);
      }
      return json_({ ok: true, action: row > 0 ? 'update' : 'create', review_id: r.review_id });
    }
    return json_({ ok: false, error: '알 수 없는 action: ' + action });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
