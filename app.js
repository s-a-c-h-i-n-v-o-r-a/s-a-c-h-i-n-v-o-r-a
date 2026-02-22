// ============================================================
//  SKYPILOT — App Logic & Gamification
// ============================================================

// ── State ────────────────────────────────────────────────────
const STATE_KEY = "skypilot_state";

const defaultState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastPlayDate: null,   // ISO date string (YYYY-MM-DD)
  highScores: {},       // { categoryId: bestPct }
};

let state = loadState();

// Current quiz session
let session = {
  questions: [],
  index: 0,
  correctCount: 0,
  xpEarned: 0,
  catId: null,
  answers: [],          // { q, chosen, correct, exp } for review
};

// ── XP / Level helpers ───────────────────────────────────────
const XP_PER_CORRECT   = 10;
const XP_STREAK_BONUS  = 5;   // extra XP when on a streak ≥ 3
const XP_PER_LEVEL     = 100;

function xpForCurrentLevel() { return (state.level - 1) * XP_PER_LEVEL; }
function xpForNextLevel()    { return state.level * XP_PER_LEVEL; }
function xpProgress()        { return state.xp - xpForCurrentLevel(); }
function xpNeeded()          { return XP_PER_LEVEL; }

function addXP(amount) {
  state.xp += amount;
  while (state.xp >= xpForNextLevel()) {
    state.level++;
  }
  saveState();
}

// ── Streak helpers ───────────────────────────────────────────
function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function updateStreak() {
  const today = todayISO();
  if (state.lastPlayDate === today) return;           // already played today

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayISO = yesterday.toISOString().slice(0, 10);

  if (state.lastPlayDate === yesterdayISO) {
    state.streak++;                                    // consecutive day
  } else {
    state.streak = 1;                                  // streak broken
  }
  state.lastPlayDate = today;
  saveState();
}

// ── Persistence ───────────────────────────────────────────────
function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return { ...defaultState, ...JSON.parse(raw) };
  } catch (_) {}
  return { ...defaultState };
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

// ── Screen management ─────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}

// ── Home screen ───────────────────────────────────────────────
function renderHome() {
  document.getElementById("home-xp").textContent     = state.xp;
  document.getElementById("home-streak").textContent = state.streak + "🔥";
  document.getElementById("home-level").textContent  = state.level;

  const pct = Math.min(100, Math.floor((xpProgress() / xpNeeded()) * 100));
  document.getElementById("home-xp-bar").style.width = pct + "%";

  const grid = document.getElementById("category-grid");
  grid.innerHTML = "";

  CATEGORIES.forEach(cat => {
    const qs = QUESTIONS_BY_CAT[cat.id] || [];
    const best = state.highScores[cat.id] || 0;
    const stars = scoreToStars(best);

    const card = document.createElement("button");
    card.className = "cat-card";
    card.style.setProperty("--cat-color", cat.color);
    card.innerHTML = `
      <span class="cat-icon">${cat.icon}</span>
      <span class="cat-label">${cat.label}</span>
      <span class="cat-count">${qs.length} questions</span>
      <span class="cat-stars">${stars}</span>
    `;
    card.addEventListener("click", () => startQuiz(cat.id));
    grid.appendChild(card);
  });
}

function scoreToStars(pct) {
  if (pct >= 90) return "⭐⭐⭐";
  if (pct >= 70) return "⭐⭐";
  if (pct >= 50) return "⭐";
  return "☆☆☆";
}

// ── Quiz start ────────────────────────────────────────────────
function startQuiz(catId) {
  updateStreak();

  const pool = catId === "all"
    ? shuffle([...QUESTIONS])
    : shuffle([...(QUESTIONS_BY_CAT[catId] || [])]);

  // Take up to 10 questions per session
  session = {
    questions: pool.slice(0, Math.min(10, pool.length)),
    index: 0,
    correctCount: 0,
    xpEarned: 0,
    catId,
    answers: [],
  };

  const catLabel = catId === "all"
    ? "🎲 All Topics"
    : CATEGORIES.find(c => c.id === catId)?.label || catId;

  document.getElementById("quiz-category-label").textContent = catLabel;
  document.getElementById("live-xp").textContent = "0 XP";

  showScreen("screen-quiz");
  renderQuestion();
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ── Render question ───────────────────────────────────────────
function renderQuestion() {
  const { questions, index } = session;
  const q = questions[index];

  document.getElementById("quiz-progress").textContent =
    `${index + 1} / ${questions.length}`;

  const pct = (index / questions.length) * 100;
  document.getElementById("progress-fill").style.width = pct + "%";

  document.getElementById("question-text").textContent = q.q;

  const answersEl = document.getElementById("answers");
  answersEl.innerHTML = "";

  // Shuffle the displayed answers but track which index was correct
  const indices = shuffle([0, 1, 2, 3]);
  q._displayOrder = indices;

  indices.forEach((origIdx) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = q.answers[origIdx];
    btn.dataset.orig = origIdx;
    btn.addEventListener("click", () => handleAnswer(origIdx, btn));
    answersEl.appendChild(btn);
  });

  // Hide feedback
  const feedbackEl = document.getElementById("feedback");
  feedbackEl.hidden = true;
  feedbackEl.className = "feedback";
}

// ── Handle answer ─────────────────────────────────────────────
function handleAnswer(chosenOrig, btn) {
  const { questions, index } = session;
  const q = questions[index];
  const isCorrect = chosenOrig === q.correct;

  // Disable all buttons
  document.querySelectorAll(".answer-btn").forEach(b => {
    b.disabled = true;
    if (parseInt(b.dataset.orig) === q.correct) {
      b.classList.add("correct");
    }
  });

  if (!isCorrect) {
    btn.classList.add("wrong");
  }

  // XP calculation
  let xp = 0;
  if (isCorrect) {
    xp = XP_PER_CORRECT;
    if (state.streak >= 3) xp += XP_STREAK_BONUS;
    session.correctCount++;
  }
  session.xpEarned += xp;

  // Store for review
  session.answers.push({
    q: q.q,
    chosen: q.answers[chosenOrig],
    correct: q.answers[q.correct],
    isCorrect,
    exp: q.exp,
  });

  // Show feedback
  const feedbackEl = document.getElementById("feedback");
  feedbackEl.hidden = false;
  feedbackEl.className = "feedback " + (isCorrect ? "correct" : "wrong");

  document.getElementById("feedback-icon").textContent = isCorrect ? "✅" : "❌";
  document.getElementById("feedback-msg").textContent  = isCorrect
    ? ["Correct! Great work!", "Nailed it!", "Spot on!", "That's right!"][Math.floor(Math.random() * 4)]
    : `Correct answer: "${q.answers[q.correct]}"`;
  document.getElementById("feedback-exp").textContent  = q.exp;

  if (xp > 0) {
    document.getElementById("live-xp").textContent =
      `+${xp} XP  (${session.xpEarned} total)`;
  }

  document.getElementById("btn-next").textContent =
    index + 1 < questions.length ? "Next →" : "See Results →";
}

// ── Next question ─────────────────────────────────────────────
function nextQuestion() {
  session.index++;

  if (session.index >= session.questions.length) {
    finishQuiz();
  } else {
    renderQuestion();
  }
}

// ── Finish quiz ───────────────────────────────────────────────
function finishQuiz() {
  const { questions, correctCount, xpEarned, catId } = session;
  const total   = questions.length;
  const pct     = Math.round((correctCount / total) * 100);

  // Award XP and save
  addXP(xpEarned);

  // Update high score for this category
  const prevBest = state.highScores[catId] || 0;
  if (pct > prevBest) {
    state.highScores[catId] = pct;
    saveState();
  }

  // Badge based on score
  let badge = "🏅", title = "Quiz Complete!";
  if (pct === 100) { badge = "🏆"; title = "Perfect Score!"; }
  else if (pct >= 80) { badge = "🥇"; title = "Excellent!"; }
  else if (pct >= 60) { badge = "🥈"; title = "Good Job!"; }
  else if (pct < 40)  { badge = "📚"; title = "Keep Studying!"; }

  document.getElementById("result-badge").textContent = badge;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-subtitle").textContent =
    pct >= 70
      ? "You're on your way to becoming a pilot! ✈️"
      : "Review the explanations below and try again.";

  document.getElementById("res-score").textContent    = `${correctCount}/${total}`;
  document.getElementById("res-xp").textContent       = `+${xpEarned}`;
  document.getElementById("res-accuracy").textContent = `${pct}%`;

  // Review list
  const reviewEl = document.getElementById("review-list");
  reviewEl.innerHTML = "<h3 class='review-title'>Review</h3>";

  session.answers.forEach((a, i) => {
    const item = document.createElement("div");
    item.className = "review-item " + (a.isCorrect ? "correct" : "wrong");
    item.innerHTML = `
      <p class="review-q"><strong>Q${i+1}:</strong> ${a.q}</p>
      ${!a.isCorrect ? `<p class="review-your">Your answer: <em>${a.chosen}</em></p>` : ""}
      <p class="review-correct">Correct: <strong>${a.correct}</strong></p>
      <p class="review-exp">${a.exp}</p>
    `;
    reviewEl.appendChild(item);
  });

  showScreen("screen-result");
}

// ── Event listeners ───────────────────────────────────────────
document.getElementById("btn-random").addEventListener("click", () => startQuiz("all"));

document.getElementById("btn-back").addEventListener("click", () => {
  if (confirm("Leave quiz? Your progress will be lost.")) {
    renderHome();
    showScreen("screen-home");
  }
});

document.getElementById("btn-next").addEventListener("click", nextQuestion);

document.getElementById("btn-retry").addEventListener("click", () => {
  startQuiz(session.catId);
});

document.getElementById("btn-home").addEventListener("click", () => {
  renderHome();
  showScreen("screen-home");
});

// ── Init ──────────────────────────────────────────────────────
renderHome();
showScreen("screen-home");
