// ─── State ────────────────────────────────────────────────────────────────────
let state = {
  questions:      [],
  current:        0,
  score:          0,
  streak:         0,
  bestStreak:     0,
  answered:       false,
  categoryFilter: null,
  breakdown:      {},   // { categoryKey: { correct, total } }
};

const POINTS_BASE    = 10;
const STREAK3_BONUS  = 5;   // extra pts when streak hits 3
const STREAK5_BONUS  = 10;  // extra pts when streak hits 5+

// Persist best score & streak across sessions
let bests = JSON.parse(localStorage.getItem('skypilot_bests') || '{"score":0,"streak":0}');

// ─── Screen helper ────────────────────────────────────────────────────────────
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  window.scrollTo(0, 0);
}

// ─── Home screen ──────────────────────────────────────────────────────────────
function initHome() {
  document.getElementById('stat-best').textContent   = bests.score;
  document.getElementById('stat-streak').textContent = bests.streak;
}

document.getElementById('btn-start').addEventListener('click', () => {
  state.categoryFilter = null;
  startQuiz();
});

document.getElementById('btn-categories').addEventListener('click', () => {
  buildCategoryScreen();
  show('categories');
});

document.getElementById('btn-back-home').addEventListener('click', () => {
  show('home');
  initHome();
});

// ─── Category screen ──────────────────────────────────────────────────────────
function buildCategoryScreen() {
  const list = document.getElementById('category-list');
  list.innerHTML = '';

  // "All topics" card first
  appendCategoryCard(list, null, '🌐', 'All Topics', QUESTIONS.length);

  Object.entries(CATEGORIES).forEach(([key, cat]) => {
    const count = QUESTIONS.filter(q => q.category === key).length;
    appendCategoryCard(list, key, cat.icon, cat.name, count);
  });
}

function appendCategoryCard(parent, key, icon, name, count) {
  const card = document.createElement('div');
  card.className = 'category-card';
  card.innerHTML = `
    <span class="cat-icon">${icon}</span>
    <span class="cat-name">${name}</span>
    <span class="cat-count">${count} question${count !== 1 ? 's' : ''}</span>
  `;
  card.addEventListener('click', () => {
    state.categoryFilter = key;
    startQuiz();
  });
  parent.appendChild(card);
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────
function startQuiz() {
  let pool = state.categoryFilter
    ? QUESTIONS.filter(q => q.category === state.categoryFilter)
    : [...QUESTIONS];

  // Shuffle and cap at 20 questions
  pool = pool.sort(() => Math.random() - 0.5).slice(0, 20);

  state.questions  = pool;
  state.current    = 0;
  state.score      = 0;
  state.streak     = 0;
  state.bestStreak = 0;
  state.breakdown  = {};

  // Initialise per-category totals
  pool.forEach(q => {
    if (!state.breakdown[q.category]) {
      state.breakdown[q.category] = { correct: 0, total: 0 };
    }
    state.breakdown[q.category].total++;
  });

  show('quiz');
  renderQuestion();
}

function renderQuestion() {
  const q     = state.questions[state.current];
  const total = state.questions.length;

  // Header counters
  document.getElementById('q-counter').textContent    = `${state.current + 1} / ${total}`;
  document.getElementById('progress-fill').style.width = `${(state.current / total) * 100}%`;
  document.getElementById('score-display').textContent = `${state.score} pts`;
  document.getElementById('streak-count').textContent  = state.streak;

  // Category badge
  const cat   = CATEGORIES[q.category];
  const badge = document.getElementById('category-badge');
  badge.textContent = `${cat.icon} ${cat.name}`;
  badge.className   = `badge ${cat.badge}`;

  // Question text
  document.getElementById('question-text').textContent = q.q;

  // Build option buttons
  const opts    = document.getElementById('options-container');
  const letters = ['A', 'B', 'C', 'D'];
  opts.innerHTML = '';
  q.options.forEach((optText, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span>${optText}`;
    btn.addEventListener('click', () => selectAnswer(i));
    opts.appendChild(btn);
  });

  // Hide explanation
  document.getElementById('explanation').style.display = 'none';
  state.answered = false;
}

function selectAnswer(index) {
  if (state.answered) return;
  state.answered = true;

  const q    = state.questions[state.current];
  const btns = document.querySelectorAll('.option-btn');

  // Disable all buttons and highlight
  btns.forEach((btn, i) => {
    btn.setAttribute('disabled', true);
    if (i === q.correct) btn.classList.add('correct');
    else if (i === index) btn.classList.add('wrong');
  });

  const isCorrect = index === q.correct;

  if (isCorrect) {
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    // Bonus points for streaks
    let pts = POINTS_BASE;
    if (state.streak >= 5)      pts += STREAK5_BONUS;
    else if (state.streak >= 3) pts += STREAK3_BONUS;
    state.score += pts;
    state.breakdown[q.category].correct++;

    // Flash score green briefly
    const scoreEl = document.getElementById('score-display');
    scoreEl.textContent = `${state.score} pts`;
    scoreEl.style.color = 'var(--green)';
    setTimeout(() => { scoreEl.style.color = 'var(--sun)'; }, 700);
  } else {
    state.streak = 0;
  }

  // Update streak display
  document.getElementById('streak-count').textContent  = state.streak;
  document.getElementById('score-display').textContent = `${state.score} pts`;

  // Show explanation
  document.getElementById('explanation-text').textContent = q.explanation;
  document.getElementById('explanation').style.display    = 'flex';
}

document.getElementById('btn-next').addEventListener('click', () => {
  state.current++;
  if (state.current >= state.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
});

// ─── Results ──────────────────────────────────────────────────────────────────
function showResults() {
  const total   = state.questions.length;
  const correct = Object.values(state.breakdown).reduce((sum, c) => sum + c.correct, 0);
  const pct     = Math.round((correct / total) * 100);

  // Save bests
  if (state.score      > bests.score)  bests.score  = state.score;
  if (state.bestStreak > bests.streak) bests.streak = state.bestStreak;
  localStorage.setItem('skypilot_bests', JSON.stringify(bests));

  // Verdict message
  let icon, title, subtitle;
  if (pct >= 80) {
    icon = '🏆'; title = 'Cleared for Take-Off!';
    subtitle = `${pct}% correct — outstanding. You're ready to fly.`;
  } else if (pct >= 60) {
    icon = '✈️'; title = 'On Final Approach';
    subtitle = `${pct}% correct — nearly there. A little more study and you've got it.`;
  } else {
    icon = '📚'; title = 'Back to the Books';
    subtitle = `${pct}% correct — review the theory and try again. You'll get there!`;
  }

  document.getElementById('result-icon').textContent     = icon;
  document.getElementById('result-title').textContent    = title;
  document.getElementById('result-subtitle').textContent = subtitle;
  document.getElementById('res-score').textContent       = state.score;
  document.getElementById('res-correct').textContent     = `${correct}/${total}`;
  document.getElementById('res-streak').textContent      = state.bestStreak;

  // Per-category breakdown
  const breakdownEl = document.getElementById('category-breakdown');
  breakdownEl.innerHTML = '';
  Object.entries(state.breakdown).forEach(([key, val]) => {
    const cat    = CATEGORIES[key];
    const catPct = val.total ? Math.round((val.correct / val.total) * 100) : 0;
    const color  = catPct >= 70 ? 'var(--green)' : catPct >= 50 ? 'var(--sun)' : 'var(--red)';
    const row    = document.createElement('div');
    row.className = 'breakdown-row';
    row.innerHTML = `
      <span class="cat-label">${cat.icon} ${cat.name}</span>
      <span class="cat-score" style="color:${color}">${val.correct}/${val.total}</span>
    `;
    breakdownEl.appendChild(row);
  });

  show('results');
}

document.getElementById('btn-retry').addEventListener('click', () => {
  state.categoryFilter = null;
  startQuiz();
});

document.getElementById('btn-home').addEventListener('click', () => {
  show('home');
  initHome();
});

// ─── Boot ─────────────────────────────────────────────────────────────────────
initHome();
