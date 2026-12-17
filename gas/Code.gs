const SCORES_SHEET_NAME = "Scores";
const DURATION_CATEGORIES = [
  { min: 10, max: 600, all: true },
  { min: 10, max: 60 },
  { min: 61, max: 120 },
  { min: 121, max: 240 },
  { min: 241, max: 360 },
  { min: 361, max: 480 },
  { min: 481, max: 600 }
];

function doGet() {
  return HtmlService.createTemplateFromFile("Index")
    .evaluate()
    .setTitle("かずくんりゅうタイピング")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

function setup() {
  const spreadsheet = getSpreadsheet_();
  return spreadsheet.getUrl();
}

function getLeaderboard(categoryIndex) {
  const index = Number(categoryIndex);
  if (!Number.isInteger(index) || index < 0 || index >= DURATION_CATEGORIES.length) {
    throw new Error("ランキング部門が正しくありません。");
  }
  const category = DURATION_CATEGORIES[index];
  const sheet = getSpreadsheet_().getSheetByName(SCORES_SHEET_NAME);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return [];
    return sheet.getRange(2, 1, lastRow - 1, 5).getValues()
      .map((row) => ({
        name: String(row[0]),
        score: Number(row[1]),
        difficulty: Number(row[2]),
        createdAt: row[3] instanceof Date ? row[3].toISOString() : String(row[3]),
        duration: Number(row[4])
      }))
      .filter((entry) => Number.isSafeInteger(entry.score) &&
        Number.isInteger(entry.duration) &&
        entry.duration >= category.min && entry.duration <= category.max)
      .sort((a, b) => b.score - a.score);
  } finally {
    lock.releaseLock();
  }
}

function submitScore(entry) {
  if (!entry || typeof entry !== "object") {
    throw new Error("スコアの形式が正しくありません。");
  }
  const score = Number(entry.score);
  const difficulty = Number(entry.difficulty);
  const duration = Number(entry.duration);
  const name = sanitizePlayerName_(entry.name);
  if (!Number.isSafeInteger(score)) {
    throw new Error("スコアは安全な整数で指定してください。");
  }
  if (![1, 2, 3].includes(difficulty)) {
    throw new Error("難易度が正しくありません。");
  }
  if (!Number.isInteger(duration) || duration < 10 || duration > 600) {
    throw new Error("制限時間は10〜600秒の整数で指定してください。");
  }

  const sheet = getSpreadsheet_().getSheetByName(SCORES_SHEET_NAME);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet.appendRow([safeSheetText_(name), score, difficulty, new Date(), duration]);
  } finally {
    lock.releaseLock();
  }
  const categoryIndex = categoryIndexForDuration_(duration);
  return {
    scores: getLeaderboard(categoryIndex),
    rank: getScoreRank_(categoryIndex, score)
  };
}

function getScoreRank_(categoryIndex, score) {
  if (!Number.isInteger(categoryIndex) || categoryIndex < 0 || categoryIndex >= DURATION_CATEGORIES.length) {
    throw new Error("ランキング部門が正しくありません。");
  }
  const category = DURATION_CATEGORIES[categoryIndex];
  const sheet = getSpreadsheet_().getSheetByName(SCORES_SHEET_NAME);
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 1;
  const rows = sheet.getRange(2, 1, lastRow - 1, 5).getValues();
  const higherCount = rows.filter((row) =>
    Number(row[1]) > score &&
    Number.isInteger(Number(row[4])) &&
    Number(row[4]) >= category.min &&
    Number(row[4]) <= category.max
  ).length;
  return higherCount + 1;
}

function categoryIndexForDuration_(duration) {
  return DURATION_CATEGORIES.findIndex((category, index) =>
    index > 0 && duration >= category.min && duration <= category.max
  );
}

function getSpreadsheet_() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty("SCORES_SPREADSHEET_ID");
  if (!spreadsheetId) {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      spreadsheetId = properties.getProperty("SCORES_SPREADSHEET_ID");
      if (!spreadsheetId) {
        const spreadsheet = SpreadsheetApp.create("かずくんりゅうタイピング ランキング");
        const sheet = spreadsheet.getSheets()[0];
        sheet.setName(SCORES_SHEET_NAME);
        sheet.appendRow(["なまえ", "スコア", "むずかしさ", "日時", "制限時間秒"]);
        sheet.setFrozenRows(1);
        properties.setProperty("SCORES_SPREADSHEET_ID", spreadsheet.getId());
        spreadsheetId = spreadsheet.getId();
      }
    } finally {
      lock.releaseLock();
    }
  }
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const scoresSheet = spreadsheet.getSheetByName(SCORES_SHEET_NAME);
  if (scoresSheet.getRange(1, 5).getValue() !== "制限時間秒") {
    scoresSheet.getRange(1, 5).setValue("制限時間秒");
  }
  return spreadsheet;
}

function sanitizePlayerName_(value) {
  const name = String(value == null ? "" : value)
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, 16);
  return name || "ゲスト";
}

function safeSheetText_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}
