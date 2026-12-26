/**
 * お悩み相談フォームの受け口（Google Apps Script）
 *
 * サイトの /api/contact から届いた相談を、
 *   1) このスクリプトがついているスプレッドシートに1行残す
 *   2) このスクリプトの持ち主の Gmail にメールで知らせる
 *
 * 使い方は同じフォルダの README.md を参照。
 * メールアドレスや合言葉はここに書かない（宛先は「スクリプトの持ち主」になる）。
 *
 * 下の1行で、許可の範囲を「このスプレッドシートだけ」にしぼる。
 * @OnlyCurrentDoc
 */

var SHEET_NAME = "お悩み相談";
var MAX_NICKNAME = 50;
var MAX_CATEGORY = 30;
var MAX_MESSAGE = 5000;

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var nickname = clean_(data.nickname, MAX_NICKNAME) || "匿名さん";
    var category = clean_(data.category, MAX_CATEGORY) || "未選択";
    var message = clean_(data.message, MAX_MESSAGE);
    if (!message) return json_({ ok: false, error: "empty" });

    var mailNote = save_(nickname, category, message);
    return json_({ ok: true, mail: mailNote });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/** 最初に1回、エディタの「実行」で動かす。許可の画面が出て、テストの1件が届く。 */
function test() {
  var note = save_("テスト", "その他", "これはテストです。この行とメールが届いていれば、受け口は動いています。");
  Logger.log("メール: " + note);
}

function save_(nickname, category, message) {
  var now = new Date();
  var sheet = getSheet_();
  var row = sheet.getLastRow() + 1;
  // 文字として入れる（= や + で始まる文が数式として動かないようにする）
  sheet.getRange(row, 1, 1, 5).setNumberFormats([["yyyy-MM-dd HH:mm", "@", "@", "@", "@"]]);
  sheet.getRange(row, 1, 1, 4).setValues([[now, text_(nickname), text_(category), text_(message)]]);

  var mailNote = "送信ずみ";
  try {
    var when = Utilities.formatDate(now, "Asia/Tokyo", "yyyy-MM-dd HH:mm");
    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      subject: "💌 新しいお悩みが届きました（" + category + "）",
      body:
        "ニックネーム: " + nickname + "\n" +
        "カテゴリ: " + category + "\n" +
        "受け取った時刻: " + when + "\n\n" +
        "お悩み:\n" + message + "\n\n" +
        "― attraction magnifier の相談フォームから ―",
    });
  } catch (err) {
    mailNote = "メール失敗: " + String(err);
  }
  sheet.getRange(row, 5).setValue(mailNote);
  return mailNote;
}

function getSheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, 5).setValues([["受け取った時刻", "ニックネーム", "カテゴリ", "お悩み", "メール"]]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** = + - @ で始まる文は、頭に ' をつけて文字として入れる（シートには ' は出ない）。 */
function text_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function clean_(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/^\s+|\s+$/g, "").slice(0, max);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
