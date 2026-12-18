const phrases = [
  { text: "あおいそら", romaji: "aoisora", level: 1 },
  { text: "ねこがねている", romaji: "nekoganeteiru", level: 1 },
  { text: "あさごはんをたべる", romaji: "asagohanwotaberu", level: 1 },
  { text: "いぬとさんぽする", romaji: "inutosanposuru", level: 1 },
  { text: "あかいりんご", romaji: "akairingo", level: 1 },
  { text: "そらににじがでた", romaji: "soraninijigadeta", level: 1 },
  { text: "おはなにみずをあげる", romaji: "ohananimizuwoageru", level: 1 },
  { text: "うみでかいがらひろい", romaji: "umidekaigarahiroi", level: 1 },
  { text: "きょうもいいてんき", romaji: "kyoumoiitenki", level: 1 },
  { text: "おやつはぷりん", romaji: "oyatsuhapurin", level: 1 },
  { text: "はやおきできた", romaji: "hayaokidekita", level: 1 },
  { text: "こうえんであそぼう", romaji: "kouendeasobou", level: 1 },
  { text: "ふわふわのくも", romaji: "fuwafuwanokumo", level: 1 },
  { text: "あしたはおやすみ", romaji: "ashitahaoyasumi", level: 1 },
  { text: "おおきなこえであいさつ", romaji: "ookinakoedeaisatsu", level: 1 },
  { text: "かずくんりゅう", romaji: "kazukunryuu", level: 1 },
  { text: "かずパカ", romaji: "kazupaka", level: 1 },

  { text: "きょうはいいてんき", romaji: "kyouhaiitenki", level: 2 },
  { text: "くじらのかぞく", romaji: "kujiranokazoku", level: 2 },
  { text: "たんぽぽがさいた", romaji: "tanpopogasaita", level: 2 },
  { text: "まいにちれんしゅう", romaji: "mainichirenshuu", level: 2 },
  { text: "せかいはじめまして", romaji: "sekaihajimemashite", level: 2 },
  { text: "ゆめをみつけよう", romaji: "yumewomitsukeyou", level: 2 },
  { text: "あしたもがんばろう", romaji: "ashitamoganbarou", level: 2 },
  { text: "ともだちとこうえんへ", romaji: "tomodachitokouenhe", level: 2 },
  { text: "おいしいやさいをたべる", romaji: "oishiiyasaiwotaberu", level: 2 },
  { text: "でんしゃにのってでかける", romaji: "denshaninottedekakeru", level: 2 },
  { text: "まどからそよかぜがふく", romaji: "madokarasoyokazegafuku", level: 2 },
  { text: "ゆうやけがまちをそめる", romaji: "yuuyakegamachiwosomeru", level: 2 },
  { text: "おんがくにあわせてうたう", romaji: "ongakuniawaseteutau", level: 2 },
  { text: "あたらしいぼうしをかう", romaji: "atarashiiboushiwokau", level: 2 },
  { text: "しろいゆきがふりはじめた", romaji: "shiroiyukigafurihajimeta", level: 2 },
  { text: "ひかりあつめゲーム", romaji: "hikariatsumegeemu", level: 2 },

  { text: "ながれぼしにねがいをこめる", romaji: "nagareboshininegaiwokomeru", level: 3 },
  { text: "ひみつのたからばこをみつけた", romaji: "himitsunotakarabakowomitsuketa", level: 3 },
  { text: "こうさてんをみぎにまがります", romaji: "kousatenwomiginimagarimasu", level: 3 },
  { text: "ちいさなゆうきがおおきなちから", romaji: "chiisanayuukigaookinachikara", level: 3 },
  { text: "あきのもりでどんぐりをひろった", romaji: "akinomoridedonguriwohirotta", level: 3 },
  { text: "まほうのことばをとなえてみよう", romaji: "mahounokotobawotonaetemiyou", level: 3 },
  { text: "おおぞらをとぶとりをながめる", romaji: "oozorawotobutoriwonagameru", level: 3 },
  { text: "みんなのえがおがあつまるひ", romaji: "minnanoegaogaatsumaruhi", level: 3 },
  { text: "しんぶんをよんであたらしいことをしる", romaji: "shinbunwoyondeatarashiikotowoshiru", level: 3 },
  { text: "しずかなよるにほしをかぞえる", romaji: "shizukanayorunihoshiwokazoeru", level: 3 },
  { text: "たいせつなやくそくをわすれない", romaji: "taisetsunayakusokuwowasurenai", level: 3 },
  { text: "ちからをあわせてさいごまでやろう", romaji: "chikarawoawasetesaigomadeyarou", level: 3 },
  { text: "おもいでのしゃしんをみんなでみる", romaji: "omoidenoshashinwominnademiru", level: 3 },
  { text: "あたらしいことにちょうせんしよう", romaji: "atarashiikotonichousenshiyou", level: 3 },
  { text: "まっすぐすすんでゆめにちかづく", romaji: "massugususundeyumenichikazuku", level: 3 }
];

const prompt = document.querySelector("#prompt");
const romaji = document.querySelector("#romaji");
const input = document.querySelector("#typingInput");
const startButton = document.querySelector("#startButton");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");
const levelElement = document.querySelector("#level");
const progress = document.querySelector("#progress");
const difficulty = document.querySelector("#difficulty");
const hint = document.querySelector("#hint");
const difficultySelect = document.querySelector("#difficultySelect");
const durationInput = document.querySelector("#durationInput");
const playerNameInput = document.querySelector("#playerName");
const skipRankingInput = document.querySelector("#skipRanking");
const soundButton = document.querySelector("#soundButton");
const ranking = document.querySelector("#ranking");
const rankingTitle = document.querySelector("#rankingTitle");
const rankingStatus = document.querySelector("#rankingStatus");
const rankingCategoryLabel = document.querySelector("#rankingCategory");
const rankingPrevious = document.querySelector("#rankingPrevious");
const rankingNext = document.querySelector("#rankingNext");

const difficultyNames = { 1: "やさしい", 2: "ふつう", 3: "むずかしい" };
const correctPoints = { 1: 120, 2: 180, 3: 250 };
const rankingCategories = [
  { label: "全体", min: 10, max: 600, all: true },
  { label: "〜1分", min: 10, max: 60 },
  { label: "1分〜2分", min: 61, max: 120 },
  { label: "2分〜4分", min: 121, max: 240 },
  { label: "4分〜6分", min: 241, max: 360 },
  { label: "6分〜8分", min: 361, max: 480 },
  { label: "8分〜10分", min: 481, max: 600 }
];
const SUPABASE_URL = "https://ccljmwfcxygupvwlcvon.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_tiAfzuOLLm4G5jrP890BWA_VmOh8wRX";
const SUPABASE_TABLE = "typing_scores";
const SUPABASE_PAGE_SIZE = 1000;
const romajiAlternatives = {
  shi: ["shi", "si"],
  chi: ["chi", "ti"],
  tsu: ["tsu", "tu"],
  fu: ["fu", "hu"],
  ji: ["ji", "zi"],
  sha: ["sha", "sya"],
  shu: ["shu", "syu"],
  sho: ["sho", "syo"],
  cha: ["cha", "tya"],
  chu: ["chu", "tyu"],
  cho: ["cho", "tyo"],
  ja: ["ja", "zya", "jya"],
  ju: ["ju", "zyu", "jyu"],
  jo: ["jo", "zyo", "jyo"]
};
const alternativeTokens = Object.keys(romajiAlternatives).sort((a, b) => b.length - a.length);
let score = 0;
let time = 30;
let currentPhrase;
let currentRomanizations = [];
let gameDuration = 30;
let rankingCategoryIndex = 0;
let timer;
let answerTimer;
let running = false;
let answerLocked = false;
let soundEnabled = true;
let mistakesThisPhrase = 0;
let rankingOptOutMessageActive = false;

function isGasOnline() {
  return typeof google !== "undefined" && google.script && google.script.run;
}

function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL.trim() && SUPABASE_PUBLIC_KEY.trim());
}

function getSupabaseHeaders(extraHeaders = {}) {
  const headers = {
    apikey: SUPABASE_PUBLIC_KEY,
    ...extraHeaders
  };
  if (!SUPABASE_PUBLIC_KEY.startsWith("sb_publishable_")) {
    headers.Authorization = `Bearer ${SUPABASE_PUBLIC_KEY}`;
  }
  return headers;
}

async function getSupabaseScores(categoryIndex) {
  const category = rankingCategories[categoryIndex];
  const scores = [];
  let offset = 0;
  let total = null;

  while (total === null || offset < total) {
    const url = new URL(`${SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/${SUPABASE_TABLE}`);
    url.searchParams.set("select", "name,score,difficulty,duration,created_at");
    url.searchParams.set("order", "score.desc,created_at.asc");
    url.searchParams.set("limit", String(SUPABASE_PAGE_SIZE));
    url.searchParams.set("offset", String(offset));

    if (!category.all) {
      url.searchParams.set("and", `(duration.gte.${category.min},duration.lte.${category.max})`);
    }

    const response = await fetch(url, {
      method: "GET",
      headers: getSupabaseHeaders({ Prefer: "count=exact" })
    });

    if (!response.ok) {
      throw new Error(`ランキング取得エラー (${response.status})`);
    }

    const page = await response.json();
    if (!Array.isArray(page)) {
      throw new Error("ランキングの応答形式が正しくありません。");
    }

    scores.push(...page.map((entry) => ({
      name: String(entry.name),
      score: Number(entry.score),
      difficulty: Number(entry.difficulty),
      duration: Number(entry.duration),
      createdAt: entry.created_at
    })));

    const contentRange = response.headers.get("content-range");
    const reportedTotal = contentRange && Number(contentRange.split("/")[1]);
    if (Number.isFinite(reportedTotal)) total = reportedTotal;
    offset += page.length;

    if (page.length === 0) break;
    if (total === null && page.length < SUPABASE_PAGE_SIZE) break;
  }

  return scores
    .filter((entry) => Number.isSafeInteger(entry.score) &&
      Number.isInteger(entry.duration) &&
      entry.duration >= category.min && entry.duration <= category.max)
    .sort((a, b) => b.score - a.score);
}

async function submitSupabaseScore(entry) {
  const url = `${SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/${SUPABASE_TABLE}`;
  const response = await fetch(url, {
    method: "POST",
    headers: getSupabaseHeaders({
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    }),
    body: JSON.stringify({
      name: entry.name,
      score: entry.score,
      difficulty: entry.difficulty,
      duration: entry.duration
    })
  });

  if (!response.ok) {
    throw new Error(`ランキング登録エラー (${response.status})`);
  }
}

function choosePhrase() {
  const selected = difficultySelect.value;
  const level = selected === "random" ? 1 + Math.floor(Math.random() * 3) : Number(selected);
  const eligible = phrases.filter((phrase) => phrase.level === level);
  const pool = eligible.length > 1 ? eligible.filter((phrase) => phrase !== currentPhrase) : eligible;
  currentPhrase = pool[Math.floor(Math.random() * pool.length)];
  currentRomanizations = getRomanizationVariants(currentPhrase.romaji);
  difficulty.textContent = difficultyNames[level];
  levelElement.textContent = selected === "random" ? "ランダム" : difficultyNames[level];
  hint.textContent = `正解 +${correctPoints[level]}点、1回目ミス無料・以降ミス数×35点`;
  prompt.textContent = currentPhrase.text;
  romaji.textContent = currentPhrase.romaji;
  input.value = "";
  input.className = "typing-input";
  progress.style.width = "0%";
  mistakesThisPhrase = 0;
  answerLocked = false;
  input.disabled = !running;
  if (running) input.focus();
}

function getRomanizationVariants(romajiText) {
  const variants = [];
  function addVariants(position, result) {
    if (position === romajiText.length) {
      variants.push(result);
      return;
    }

    const token = alternativeTokens.find((candidate) => romajiText.startsWith(candidate, position));
    if (!token) {
      addVariants(position + 1, result + romajiText[position]);
      return;
    }

    romajiAlternatives[token].forEach((alternative) => {
      addVariants(position + token.length, result + alternative);
    });
  }

  addVariants(0, "");
  return variants;
}

function beep(frequency, duration = 0.08) {
  if (!soundEnabled) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = frequency;
  oscillator.type = "sine";
  gain.gain.setValueAtTime(0.08, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
  oscillator.onended = () => context.close();
}

function updateScore() {
  scoreElement.textContent = `${score < 0 ? "-" : ""}${String(Math.abs(score)).padStart(4, "0")}`;
}

function categoryIndexForDuration(duration) {
  return rankingCategories.findIndex((category, index) =>
    index > 0 && duration >= category.min && duration <= category.max
  );
}

function updateRankingCategory() {
  const category = rankingCategories[rankingCategoryIndex];
  rankingCategoryLabel.textContent = category.all
    ? category.label
    : `${category.label}（${category.min}〜${category.max}秒）`;
  rankingPrevious.disabled = rankingCategoryIndex === 0;
  rankingNext.disabled = rankingCategoryIndex === rankingCategories.length - 1;
}

function getLocalScores() {
  try {
    const stored = JSON.parse(localStorage.getItem("typing-high-scores") || "[]");
    return Array.isArray(stored) ? stored.filter((entry) => Number.isFinite(entry.score)) : [];
  } catch {
    return [];
  }
}

function getLocalCategoryScores(categoryIndex) {
  const category = rankingCategories[categoryIndex];
  return getLocalScores()
    .filter((entry) => Number.isInteger(entry.duration) &&
      entry.duration >= category.min && entry.duration <= category.max &&
      (category.all || categoryIndex > 0))
    .sort((a, b) => b.score - a.score);
}

function calculateLocalRank(categoryIndex, entry) {
  const scores = getLocalCategoryScores(categoryIndex);
  const scoresHigher = scores.filter((candidate) => candidate.score > entry.score).length;
  return scoresHigher + 1;
}

function renderRanking(scores) {
  ranking.replaceChildren();
  if (!scores.length) {
    const item = document.createElement("li");
    item.textContent = "まだ記録がありません";
    ranking.append(item);
    return;
  }
  scores.forEach((entry) => {
    const item = document.createElement("li");
    const durationLabel = rankingCategories[rankingCategoryIndex].all
      ? `・${entry.duration}秒`
      : "";
    item.textContent =
      `${entry.name}：${entry.score}ポイント (${difficultyNames[entry.difficulty] || "ランダム"}${durationLabel})`;
    ranking.append(item);
  });
}

function loadRanking() {
  rankingOptOutMessageActive = false;
  updateRankingCategory();
  if (isGasOnline()) {
    rankingTitle.textContent = "オンラインランキング";
    rankingStatus.textContent = "ランキングを読み込み中…";
    google.script.run
      .withSuccessHandler((scores) => {
        renderRanking(scores);
        if (!rankingOptOutMessageActive) rankingStatus.textContent = "";
      })
      .withFailureHandler((error) => {
        if (!rankingOptOutMessageActive) {
          rankingStatus.textContent = `ランキングを読み込めませんでした: ${error.message || error}`;
        }
        renderRanking(getLocalCategoryScores(rankingCategoryIndex));
      })
      .getLeaderboard(rankingCategoryIndex);
    return;
  }

  if (isSupabaseConfigured()) {
    rankingTitle.textContent = "オンラインランキング";
    rankingStatus.textContent = "ランキングを読み込み中…";
    getSupabaseScores(rankingCategoryIndex)
      .then((scores) => {
        renderRanking(scores);
        if (!rankingOptOutMessageActive) rankingStatus.textContent = "";
      })
      .catch((error) => {
        if (!rankingOptOutMessageActive) {
          rankingStatus.textContent =
            `オンラインランキングを読み込めませんでした: ${error.message || error}（端末内の記録を表示中）`;
        }
        renderRanking(getLocalCategoryScores(rankingCategoryIndex));
      });
    return;
  }

  rankingTitle.textContent = "この端末のハイスコア";
  rankingStatus.textContent = "Supabaseを設定するとオンラインランキングを利用できます";
  renderRanking(getLocalCategoryScores(rankingCategoryIndex));
}

function storeScore() {
  if (skipRankingInput.checked) {
    rankingOptOutMessageActive = true;
    romaji.textContent = `${score}ポイント！`;
    rankingStatus.textContent = "ランキング不参加のため、記録は保存されません";
    return;
  }

  const entry = {
    name: (playerNameInput.value.trim() || "ゲスト").slice(0, 16),
    score,
    difficulty: difficultySelect.value === "random" ? currentPhrase.level : Number(difficultySelect.value),
    duration: gameDuration,
    createdAt: new Date().toISOString()
  };
  const localScores = [...getLocalScores(), entry]
    .sort((a, b) => b.score - a.score);
  localStorage.setItem("typing-high-scores", JSON.stringify(localScores));
  rankingCategoryIndex = categoryIndexForDuration(gameDuration);
  updateRankingCategory();
  const localRank = calculateLocalRank(rankingCategoryIndex, entry);
  romaji.textContent = `${score}ポイント！ ${localRank}位`;

  if (isGasOnline()) {
    rankingTitle.textContent = "オンラインランキング";
    rankingStatus.textContent = "ランキングに登録中…";
    google.script.run
      .withSuccessHandler((result) => {
        rankingTitle.textContent = "オンラインランキング";
        rankingStatus.textContent = "";
        renderRanking(result.scores);
        romaji.textContent = `${score}ポイント！ ${result.rank}位`;
      })
      .withFailureHandler((error) => {
        rankingStatus.textContent = `オンライン登録に失敗しました: ${error.message || error}（端末内の記録を表示中）`;
        renderRanking(getLocalCategoryScores(rankingCategoryIndex));
      })
      .submitScore(entry);
    return;
  }

  if (isSupabaseConfigured()) {
    rankingTitle.textContent = "オンラインランキング";
    rankingStatus.textContent = "オンラインランキングに登録中…";
    submitSupabaseScore(entry)
      .then(() => getSupabaseScores(rankingCategoryIndex))
      .then((scores) => {
        rankingStatus.textContent = "";
        renderRanking(scores);
        const rank = scores.filter((candidate) => candidate.score > entry.score).length + 1;
        romaji.textContent = `${score}ポイント！ ${rank}位`;
      })
      .catch((error) => {
        rankingStatus.textContent =
          `オンライン登録に失敗しました: ${error.message || error}（端末内の記録を表示中）`;
        renderRanking(getLocalCategoryScores(rankingCategoryIndex));
      });
    return;
  }

  rankingTitle.textContent = "この端末のハイスコア";
  rankingStatus.textContent = "Supabaseを設定するとオンラインランキングを利用できます";
  renderRanking(getLocalCategoryScores(rankingCategoryIndex));
}

function advanceQuestion(message, frequency) {
  if (!running || answerLocked) return;
  answerLocked = true;
  input.disabled = true;
  input.className = `typing-input ${message}`;
  beep(frequency);
  answerTimer = setTimeout(() => {
    if (running) choosePhrase();
  }, 300);
}

function retryCurrentPhrase(typed, romanizations) {
  if (!running) return;
  const correctPrefixLength = romanizations.reduce((longest, candidate) => {
    let matched = 0;
    while (matched < typed.length && typed[matched] === candidate[matched]) matched += 1;
    return Math.max(longest, matched);
  }, 0);
  const correctPrefix = typed.slice(0, correctPrefixLength);
  input.value = correctPrefix;
  input.setSelectionRange(correctPrefix.length, correctPrefix.length);
  input.focus();
  input.className = "typing-input wrong";
  mistakesThisPhrase += 1;
  if (mistakesThisPhrase > 1) {
    score -= mistakesThisPhrase * 35;
    updateScore();
    hint.textContent = `ミス${mistakesThisPhrase}回目：-${mistakesThisPhrase * 35}点。${correctPrefix.length + 1}文字目から続けてね`;
  } else {
    hint.textContent = `${correctPrefix.length + 1}文字目でミス（1回目は減点なし）。そこから続けてね`;
  }
  beep(150, 0.05);
  progress.style.width = `${Math.min(100, (correctPrefix.length / currentPhrase.romaji.length) * 100)}%`;
}

function startGame() {
  const requestedDuration = Number(durationInput.value);
  if (!Number.isInteger(requestedDuration) || requestedDuration < 10 || requestedDuration > 600) {
    durationInput.setCustomValidity("10〜600秒の整数を入力してください。");
    durationInput.reportValidity();
    durationInput.focus();
    return;
  }
  durationInput.setCustomValidity("");
  rankingOptOutMessageActive = false;
  gameDuration = requestedDuration;
  clearInterval(timer);
  clearTimeout(answerTimer);
  score = 0;
  time = requestedDuration;
  running = true;
  answerLocked = false;
  updateScore();
  timeElement.textContent = time;
  startButton.textContent = "がんばって！";
  startButton.disabled = true;
  difficultySelect.disabled = true;
  durationInput.disabled = true;
  playerNameInput.disabled = true;
  skipRankingInput.disabled = true;
  input.disabled = false;
  choosePhrase();
  input.focus();

  timer = setInterval(() => {
    time -= 1;
    timeElement.textContent = time;
    if (time <= 0) endGame();
  }, 1000);
}

function endGame() {
  if (!running) return;
  running = false;
  clearInterval(timer);
  clearTimeout(answerTimer);
  input.disabled = true;
  startButton.disabled = false;
  difficultySelect.disabled = false;
  durationInput.disabled = false;
  playerNameInput.disabled = false;
  skipRankingInput.disabled = false;
  startButton.textContent = "もう一回！";
  prompt.textContent = "おつかれさま！";
  romaji.textContent = `${score}ポイント！`;
  difficulty.textContent = "フィニッシュ";
  progress.style.width = "100%";
  storeScore();
  beep(660, 0.25);
}

input.addEventListener("input", () => {
  if (!running || answerLocked) return;
  const typed = input.value.toLowerCase();
  const isValidPrefix = currentRomanizations.some((candidate) => candidate.startsWith(typed));
  progress.style.width = `${Math.min(100, (typed.length / currentPhrase.romaji.length) * 100)}%`;

  if (!isValidPrefix) {
    retryCurrentPhrase(typed, currentRomanizations);
    return;
  }

  input.className = "typing-input";
  if (currentRomanizations.includes(typed)) {
    score += correctPoints[currentPhrase.level];
    updateScore();
    advanceQuestion("correct", 880);
  }
});

startButton.addEventListener("click", startGame);
soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundButton.textContent = soundEnabled ? "♪" : "×";
  soundButton.setAttribute("aria-label", soundEnabled ? "効果音を切る" : "効果音をオンにする");
});

durationInput.addEventListener("change", () => {
  const selectedDuration = Number(durationInput.value);
  const selectedCategory = categoryIndexForDuration(selectedDuration);
  if (selectedCategory >= 0) {
    rankingCategoryIndex = selectedCategory;
    loadRanking();
  }
});

rankingPrevious.addEventListener("click", () => {
  if (rankingCategoryIndex > 0) {
    rankingCategoryIndex -= 1;
    loadRanking();
  }
});

rankingNext.addEventListener("click", () => {
  if (rankingCategoryIndex < rankingCategories.length - 1) {
    rankingCategoryIndex += 1;
    loadRanking();
  }
});

loadRanking();
