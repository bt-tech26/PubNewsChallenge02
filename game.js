/* =============================================
   PUB NEWS CHALLENGE - Game Engine
   ============================================= */

(function () {
  'use strict';

  // =============================================
  // CONSTANTS
  // =============================================
  const MAX_CLUES   = 6;
  const MAX_GUESSES = 6;
  const STORAGE_KEY     = 'pubNewsChallenge_v2';
  const LEADERBOARD_KEY = 'pubNewsLeaderboard_v1';
  const INITIALS_KEY    = 'pubNewsInitials_v1';

  const RATINGS = [
    'Better Luck Next Week', // 0
    'Just Made It',          // 1
    'Close!',                // 2
    'Good Work!',            // 3
    'Sharp!',                // 4
    'Brilliant!',            // 5
    'Genius!'                // 6
  ];

  const CLUE_EMOJIS = ['🔴', '🟠', '🟡', '🟢', '🔵', '🟣'];

  // Points awarded per book: score (0-6) × 10
  const POINTS_PER_SCORE_UNIT = 10; // max 60 pts/book, 180 pts/week

  // =============================================
  // STATE
  // =============================================
  let state       = null;
  let weeklyBooks = null;   // Array[3] of book objects for this week (shuffled)
  let timerInterval = null;
  let activeLbTab   = 'points';

  // =============================================
  // DOM REFERENCES
  // =============================================
  const $ = id => document.getElementById(id);
  const el = {
    weekLabel:          $('week-label'),
    progressDots:       document.querySelectorAll('.progress-dot'),
    progressLabel:      $('book-progress-label'),
    cluesContainer:     $('clues-container'),
    guessSection:       $('guess-section'),
    guessForm:          $('guess-form'),
    guessInput:         $('guess-input'),
    guessBtn:           $('guess-btn'),
    revealBtn:          $('reveal-btn'),
    remainingCount:     $('remaining-count'),
    guessHistory:       $('guess-history'),
    guessList:          $('guess-list'),
    gameOver:           $('game-over'),
    resultIcon:         $('result-icon'),
    resultTitle:        $('result-title'),
    resultMeta:         $('result-meta'),
    resultScore:        $('result-score'),
    resultRating:       $('result-rating'),
    shareBtn:           $('share-btn'),
    nextBookBtn:        $('next-book-btn'),
    viewLeaderboardBtn: $('view-leaderboard-btn'),
    nextGameMsg:        $('next-game-msg'),
    statsBtn:           $('stats-btn'),
    statsModal:         $('stats-modal'),
    closeStats:         $('close-stats'),
    statsSummary:       $('stats-summary'),
    scoreDist:          $('score-distribution'),
    leaderboardBtn:     $('leaderboard-btn'),
    leaderboardModal:   $('leaderboard-modal'),
    closeLeaderboard:   $('close-leaderboard'),
    lbTabs:             $('lb-tabs'),
    lbContent:          $('lb-content'),
    initialsModal:      $('initials-modal'),
    initialsForm:       $('initials-form'),
    initialsInput:      $('initials-input'),
    toast:              $('toast'),
    timerDisplay:       $('timer-display'),
  };

  // =============================================
  // WEEK CALCULATION — Tuesday-based reset
  // =============================================

  function getLastTuesday(date) {
    const d = new Date(date);
    const day = d.getDay();
    const daysSinceTuesday = (day + 5) % 7; // Tue=0, Wed=1 … Mon=6
    d.setDate(d.getDate() - daysSinceTuesday);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function getTuesdayWeekKey(date) {
    const t = getLastTuesday(date);
    const mm = String(t.getMonth() + 1).padStart(2, '0');
    const dd = String(t.getDate()).padStart(2, '0');
    return `${t.getFullYear()}-${mm}-${dd}`;
  }

  function getTuesdaySeed(date) {
    return Math.floor(getLastTuesday(date).getTime() / 86400000);
  }

  function getNextTuesdayMidnight() {
    const now = new Date();
    const day = now.getDay();
    const daysUntil = ((2 - day + 7) % 7) || 7;
    const next = new Date(now);
    next.setDate(now.getDate() + daysUntil);
    next.setHours(0, 0, 0, 0);
    return next;
  }

  function formatCountdown(ms) {
    if (ms <= 0) return '00:00:00';
    const s   = Math.floor(ms / 1000);
    const d   = Math.floor(s / 86400);
    const h   = Math.floor((s % 86400) / 3600);
    const min = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = n => String(n).padStart(2, '0');
    return d > 0
      ? `${d}d ${pad(h)}:${pad(min)}:${pad(sec)}`
      : `${pad(h)}:${pad(min)}:${pad(sec)}`;
  }

  // =============================================
  // SEEDED SHUFFLE (deterministic per week)
  // =============================================

  function seededShuffle(arr, seed) {
    const a = [...arr];
    let s = Math.abs(seed | 0);
    for (let i = a.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) | 0;
      const j = (s >>> 0) % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // =============================================
  // BOOK SELECTION
  // =============================================

  function getWeeklyBooks(date) {
    const seed = getTuesdaySeed(date);
    const ordered = [
      CLASSICS[       seed           % CLASSICS.length],
      RECENT_BESTSELLERS[(seed * 3 + 11) % RECENT_BESTSELLERS.length],
      NYT_DECADE_ONES[(seed * 7 + 13) % NYT_DECADE_ONES.length],
    ];
    return seededShuffle(ordered, seed + 999);
  }

  // =============================================
  // STORAGE — GAME STATE
  // =============================================

  function loadStorage() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
    catch (_) { return null; }
  }

  function saveStorage(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
    catch (_) {}
  }

  function defaultStats() {
    return { gamesPlayed: 0, gamesWon: 0, currentStreak: 0, maxStreak: 0,
             dist: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 } };
  }

  function freshGameSlot() {
    return { gameState: 'playing', cluesRevealed: 1, guesses: [], score: null };
  }

  function initGame() {
    const weekKey = getTuesdayWeekKey(new Date());
    const saved   = loadStorage();
    const stats   = (saved && saved.stats) ? saved.stats : defaultStats();

    if (saved && saved.weekKey === weekKey) return saved;

    const fresh = {
      weekKey,
      activeBook:          0,
      games:               [freshGameSlot(), freshGameSlot(), freshGameSlot()],
      leaderboardUpdated:  false,
      stats,
    };
    saveStorage(fresh);
    return fresh;
  }

  // =============================================
  // STORAGE — INITIALS
  // =============================================

  function getInitials() {
    return localStorage.getItem(INITIALS_KEY) || null;
  }

  function saveInitials(val) {
    localStorage.setItem(INITIALS_KEY, val.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3));
  }

  // =============================================
  // STORAGE — LEADERBOARD
  // =============================================

  function loadLeaderboard() {
    try { return JSON.parse(localStorage.getItem(LEADERBOARD_KEY)) || []; }
    catch (_) { return []; }
  }

  function saveLeaderboard(lb) {
    try { localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(lb)); }
    catch (_) {}
  }

  function calcWeekPoints(games) {
    return games.reduce((sum, g) => sum + (g.score || 0) * POINTS_PER_SCORE_UNIT, 0);
  }

  function isConsecutiveWeek(prevKey, currKey) {
    if (!prevKey) return false;
    const prev = new Date(prevKey + 'T00:00:00');
    const curr = new Date(currKey + 'T00:00:00');
    return Math.round((curr - prev) / 86400000) === 7;
  }

  function updateLeaderboard(initials, weekKey, games) {
    const lb       = loadLeaderboard();
    const allWon   = games.every(g => g.gameState === 'won');
    const weekPts  = calcWeekPoints(games);

    let entry = lb.find(e => e.initials === initials);
    if (!entry) {
      entry = { initials, totalPoints: 0, streak: 0, maxStreak: 0,
                lastWeekKey: null, lastWeekAllWon: false };
      lb.push(entry);
    }

    // Prevent double-counting the same week
    if (entry.lastWeekKey === weekKey) return weekPts;

    entry.totalPoints += weekPts;

    if (allWon) {
      entry.streak = (isConsecutiveWeek(entry.lastWeekKey, weekKey) && entry.streak > 0)
        ? entry.streak + 1
        : 1;
      entry.maxStreak = Math.max(entry.maxStreak, entry.streak);
    } else {
      entry.streak = 0;
    }

    entry.lastWeekKey    = weekKey;
    entry.lastWeekAllWon = allWon;

    saveLeaderboard(lb);
    return weekPts;
  }

  // =============================================
  // ACTIVE GAME HELPERS
  // =============================================

  function getActiveGame() { return state.games[state.activeBook]; }
  function getActiveBook() { return weeklyBooks[state.activeBook]; }

  function allGamesFinished() {
    return state.games.every(g => g.gameState !== 'playing');
  }

  // =============================================
  // GUESS LOGIC
  // =============================================

  function normalizeTitle(str) {
    return str
      .toLowerCase()
      .replace(/^(the|a|an)\s+/i, '')
      .replace(/[^a-z0-9]/g, '');
  }

  function checkGuess(guess, book) {
    const targets = [book.title].concat(book.alternates || []);
    const g = normalizeTitle(guess);
    return targets.some(t => normalizeTitle(t) === g);
  }

  function calculateScore(cluesRevealed) {
    return Math.max(0, 7 - cluesRevealed);
  }

  // =============================================
  // RENDER HELPERS
  // =============================================

  function renderWeekLabel() {
    const key    = state.weekKey;
    const [year, month, day] = key.split('-').map(Number);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    el.weekLabel.textContent = `Week of ${months[month - 1]} ${day}, ${year}`;
  }

  function renderProgress() {
    const idx = state.activeBook;
    el.progressLabel.textContent = `Book ${idx + 1} of 3`;

    el.progressDots.forEach((dot, i) => {
      dot.classList.remove('active', 'won', 'lost');
      const g = state.games[i];
      if (i === idx && g.gameState === 'playing') {
        dot.classList.add('active');
      } else if (g.gameState === 'won') {
        dot.classList.add('won');
      } else if (g.gameState === 'lost') {
        dot.classList.add('lost');
      }
    });
  }

  function renderClues() {
    const book = getActiveBook();
    const game = getActiveGame();
    el.cluesContainer.innerHTML = '';

    for (let i = 0; i < MAX_CLUES; i++) {
      const clue = book.clues[i];
      const card = document.createElement('div');
      card.className = 'clue-card';
      card.dataset.index = i;

      if (i < game.cluesRevealed) {
        card.classList.add('revealed');
        card.innerHTML = `
          <div class="clue-label">Clue ${i + 1} &middot; ${escHtml(clue.label)}</div>
          <div class="clue-text">${escHtml(clue.text)}</div>
        `;
      } else {
        card.classList.add('locked');
        card.innerHTML = `
          <div class="clue-label">Clue ${i + 1} &middot; ${escHtml(clue.label)}</div>
          <div class="clue-text" aria-hidden="true">Not yet revealed</div>
        `;
      }
      el.cluesContainer.appendChild(card);
    }
  }

  function renderGuessHistory() {
    const game = getActiveGame();
    if (!game.guesses.length) {
      el.guessHistory.classList.add('hidden');
      return;
    }
    el.guessHistory.classList.remove('hidden');
    el.guessList.innerHTML = '';

    game.guesses.forEach((g, i) => {
      const isLast = i === game.guesses.length - 1;
      const isWin  = isLast && game.gameState === 'won';
      const li = document.createElement('li');
      li.className = 'guess-item';
      li.innerHTML = `
        <span class="guess-icon">${isWin ? '✅' : '❌'}</span>
        <span class="guess-text">${escHtml(g)}</span>
      `;
      el.guessList.appendChild(li);
    });
  }

  function renderGuessControls() {
    const game = getActiveGame();
    el.remainingCount.textContent = MAX_GUESSES - game.guesses.length;
    el.revealBtn.disabled = game.cluesRevealed >= MAX_CLUES;
  }

  function renderGameOver() {
    const book = getActiveBook();
    const game = getActiveGame();
    const won  = game.gameState === 'won';

    el.guessSection.classList.add('hidden');
    el.gameOver.classList.remove('hidden');

    el.resultIcon.textContent   = won ? '🎉' : '📚';
    el.resultTitle.textContent  = book.title;
    el.resultMeta.textContent   = `by ${book.author} (${book.year < 0 ? Math.abs(book.year) + ' BC' : book.year})`;
    el.resultScore.textContent  = `${game.score}/6`;
    el.resultRating.textContent = RATINGS[game.score];

    if (!won) el.resultRating.classList.add('lost');
    else      el.resultRating.classList.remove('lost');

    if (won) {
      el.gameOver.classList.add('celebrate');
      setTimeout(() => el.gameOver.classList.remove('celebrate'), 600);
    }

    const nextIdx = state.activeBook + 1;
    if (nextIdx < 3 && state.games[nextIdx].gameState === 'playing') {
      // More books left
      el.nextBookBtn.textContent = `Book ${nextIdx + 1} of 3 \u2192`;
      el.nextBookBtn.classList.remove('hidden');
      el.viewLeaderboardBtn.classList.add('hidden');
      el.nextGameMsg.classList.add('hidden');
    } else if (allGamesFinished()) {
      // All 3 done — update leaderboard once
      el.nextBookBtn.classList.add('hidden');
      el.viewLeaderboardBtn.classList.remove('hidden');
      el.nextGameMsg.classList.remove('hidden');

      if (!state.leaderboardUpdated) {
        const initials = getInitials();
        if (initials) {
          updateLeaderboard(initials, state.weekKey, state.games);
        }
        state.leaderboardUpdated = true;
        saveStorage(state);
      }
    } else {
      // Between books (shouldn't normally show, but safe fallback)
      el.nextBookBtn.classList.add('hidden');
      el.viewLeaderboardBtn.classList.add('hidden');
      el.nextGameMsg.classList.add('hidden');
    }

    el.shareBtn.focus();
  }

  function renderAll() {
    renderWeekLabel();
    renderProgress();
    renderClues();
    renderGuessHistory();
    const game = getActiveGame();
    if (game.gameState === 'playing') {
      el.gameOver.classList.add('hidden');
      el.guessSection.classList.remove('hidden');
      renderGuessControls();
    } else {
      renderGameOver();
    }
  }

  // =============================================
  // ACTIONS
  // =============================================

  function handleGuess(raw) {
    const guess = raw.trim();
    const game  = getActiveGame();
    const book  = getActiveBook();
    if (!guess || game.gameState !== 'playing') return;

    if (checkGuess(guess, book)) {
      game.guesses.push(guess);
      game.gameState = 'won';
      game.score     = calculateScore(game.cluesRevealed);
      updateStats(true, game.score);
      saveStorage(state);
      renderAll();
    } else {
      game.guesses.push(guess);
      shakeInput();

      const exhaustedGuesses = game.guesses.length >= MAX_GUESSES;
      const exhaustedClues   = game.cluesRevealed >= MAX_CLUES;

      if (exhaustedGuesses || exhaustedClues) {
        game.gameState = 'lost';
        game.score     = 0;
        updateStats(false, 0);
        saveStorage(state);
        renderAll();
        showToast('Better luck next week!');
      } else {
        game.cluesRevealed++;
        saveStorage(state);
        renderClues();
        renderGuessHistory();
        renderGuessControls();
        showToast("Not quite — here's another clue!");
      }
    }
  }

  function handleRevealClue() {
    const game = getActiveGame();
    if (game.gameState !== 'playing' || game.cluesRevealed >= MAX_CLUES) return;
    game.cluesRevealed++;
    saveStorage(state);
    renderClues();
    renderGuessControls();
    showToast('Clue revealed!');
  }

  function handleNextBook() {
    const nextIdx = state.activeBook + 1;
    if (nextIdx >= 3) return;
    state.activeBook = nextIdx;
    saveStorage(state);

    el.gameOver.classList.add('hidden');
    el.gameOver.classList.remove('celebrate');
    el.resultRating.classList.remove('lost');
    el.guessHistory.classList.add('hidden');
    el.guessList.innerHTML = '';
    el.guessSection.classList.remove('hidden');
    el.guessInput.value = '';
    el.guessInput.focus();

    renderAll();
  }

  function updateStats(won, score) {
    const s = state.stats;
    s.gamesPlayed++;
    if (won) {
      s.gamesWon++;
      s.currentStreak++;
      s.maxStreak = Math.max(s.maxStreak, s.currentStreak);
    } else {
      s.currentStreak = 0;
    }
    s.dist[score] = (s.dist[score] || 0) + 1;
  }

  // =============================================
  // SHARE
  // =============================================

  function buildShareText() {
    const game = getActiveGame();
    const won  = game.gameState === 'won';
    const bookNum = state.activeBook + 1;

    const lines = [
      `PUB NEWS CHALLENGE ${state.weekKey}`,
      `Book ${bookNum}: ${game.score}/6 — ${RATINGS[game.score || 0]} 🦚`,
      ''
    ];

    for (let i = 0; i < MAX_CLUES; i++) {
      const dot = CLUE_EMOJIS[i];
      let mark;
      if (i < game.guesses.length - 1)       mark = '❌';
      else if (i === game.guesses.length - 1) mark = won ? '✅' : '❌';
      else if (i < game.cluesRevealed)        mark = '👀';
      else                                    mark = '🔒';
      lines.push(`${dot} ${mark}`);
    }

    lines.push('');
    lines.push('Play at: pubnewschallenge.com');
    return lines.join('\n');
  }

  function handleShare() {
    const text = buildShareText();
    if (navigator.share) {
      navigator.share({ text }).catch(() => copyToClipboard(text));
    } else {
      copyToClipboard(text);
    }
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast('Results copied to clipboard! 🦚'))
        .catch(() => legacyCopy(text));
    } else {
      legacyCopy(text);
    }
  }

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Results copied to clipboard! 🦚');
  }

  // =============================================
  // COUNTDOWN TIMER
  // =============================================

  function updateTimer() {
    const now  = new Date();
    const next = getNextTuesdayMidnight();
    el.timerDisplay.textContent = `Resets in ${formatCountdown(next - now)}`;

    const newKey = getTuesdayWeekKey(now);
    if (newKey !== state.weekKey) {
      clearInterval(timerInterval);
      state       = initGame();
      weeklyBooks = getWeeklyBooks(now);
      renderAll();
      startTimer();
    }
  }

  function startTimer() {
    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
  }

  // =============================================
  // INITIALS MODAL
  // =============================================

  function showInitialsModal() {
    el.initialsModal.classList.remove('hidden');
    el.initialsInput.focus();
  }

  function hideInitialsModal() {
    el.initialsModal.classList.add('hidden');
  }

  function handleInitialsSubmit(e) {
    e.preventDefault();
    const raw = el.initialsInput.value.replace(/[^a-zA-Z]/g, '');
    if (raw.length < 1) {
      el.initialsInput.classList.add('shake');
      setTimeout(() => el.initialsInput.classList.remove('shake'), 450);
      showToast('Please enter at least 1 letter');
      return;
    }
    saveInitials(raw);
    hideInitialsModal();
    el.guessInput.focus();
  }

  // =============================================
  // STATS MODAL
  // =============================================

  function openStats() {
    const s = state.stats;
    const winPct = s.gamesPlayed
      ? Math.round((s.gamesWon / s.gamesPlayed) * 100) : 0;

    el.statsSummary.innerHTML = `
      <div class="stat-block"><div class="stat-value">${s.gamesPlayed}</div><div class="stat-label">Played</div></div>
      <div class="stat-block"><div class="stat-value">${winPct}</div><div class="stat-label">Win %</div></div>
      <div class="stat-block"><div class="stat-value">${s.currentStreak}</div><div class="stat-label">Current Streak</div></div>
      <div class="stat-block"><div class="stat-value">${s.maxStreak}</div><div class="stat-label">Max Streak</div></div>
    `;

    const maxCount  = Math.max(1, ...Object.values(s.dist));
    const labels    = ['6','5','4','3','2','1','0'];
    const labelText = { '6':'Genius','5':'Brilliant','4':'Sharp','3':'Good','2':'Close','1':'Made It','0':'Missed' };

    el.scoreDist.innerHTML = labels.map(key => {
      const count = s.dist[key] || 0;
      const pct   = Math.round((count / maxCount) * 100);
      const isCurrent = state.games.some(g => g.score !== null && String(g.score) === key);
      return `
        <div class="dist-row">
          <div class="dist-label" title="${labelText[key]}">${key}</div>
          <div class="dist-bar-wrap">
            <div class="dist-bar ${isCurrent ? 'highlight' : ''}" style="width:${Math.max(4, pct)}%"></div>
          </div>
          <div class="dist-count">${count}</div>
        </div>
      `;
    }).join('');

    el.statsModal.classList.remove('hidden');
  }

  function closeStats() { el.statsModal.classList.add('hidden'); }

  // =============================================
  // LEADERBOARD MODAL
  // =============================================

  function openLeaderboard() {
    renderLeaderboard(activeLbTab);
    el.leaderboardModal.classList.remove('hidden');
  }

  function closeLeaderboard() { el.leaderboardModal.classList.add('hidden'); }

  function renderLeaderboard(tab) {
    activeLbTab = tab;

    // Update tab active states
    el.lbTabs.querySelectorAll('.lb-tab').forEach(btn => {
      const isActive = btn.dataset.lbTab === tab;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });

    const lb       = loadLeaderboard();
    const initials = getInitials();

    // Week summary (if all books done)
    let summaryHtml = '';
    if (allGamesFinished()) {
      const weekPts = calcWeekPoints(state.games);
      const allWon  = state.games.every(g => g.gameState === 'won');
      summaryHtml = `
        <div class="lb-week-summary">
          <div class="week-pts">${weekPts}</div>
          <div class="week-pts-label">Points this week${allWon ? ' · Week complete! 🔥' : ''}</div>
        </div>
      `;
    }

    if (!lb.length) {
      el.lbContent.innerHTML = summaryHtml + '<p class="lb-empty">No scores yet — play to be first!</p>';
      return;
    }

    // Sort
    const sorted = [...lb].sort((a, b) =>
      tab === 'streak'
        ? (b.streak - a.streak) || (b.totalPoints - a.totalPoints)
        : (b.totalPoints - a.totalPoints) || (b.streak - a.streak)
    );

    const colHeader = tab === 'streak' ? 'Streak' : 'Points';
    const colValue  = tab === 'streak'
      ? e => `${e.streak} wk${e.streak !== 1 ? 's' : ''}`
      : e => e.totalPoints.toLocaleString();

    const rows = sorted.slice(0, 10).map((entry, i) => {
      const rank    = i + 1;
      const isYou   = initials && entry.initials === initials;
      const rankCls = rank <= 3 ? `lb-rank-${rank}` : '';
      return `
        <tr class="${isYou ? 'lb-you' : ''} ${rankCls}">
          <td class="lb-rank">${rank > 3 ? rank : ''}</td>
          <td class="lb-initials">${escHtml(entry.initials)}</td>
          <td class="lb-value">${colValue(entry)}</td>
        </tr>
      `;
    }).join('');

    el.lbContent.innerHTML = `
      ${summaryHtml}
      <table class="lb-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Player</th>
            <th>${colHeader}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  // =============================================
  // UTILITIES
  // =============================================

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    el.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
      setTimeout(() => el.toast.classList.add('hidden'), 300);
    }, 2200);
  }

  function shakeInput() {
    el.guessInput.classList.remove('shake');
    void el.guessInput.offsetWidth;
    el.guessInput.classList.add('shake');
    setTimeout(() => el.guessInput.classList.remove('shake'), 450);
  }

  // =============================================
  // EVENT BINDING
  // =============================================

  function bindEvents() {
    // Guess form
    el.guessForm.addEventListener('submit', e => {
      e.preventDefault();
      const val = el.guessInput.value;
      el.guessInput.value = '';
      handleGuess(val);
    });

    el.revealBtn.addEventListener('click', handleRevealClue);
    el.shareBtn.addEventListener('click', handleShare);
    el.nextBookBtn.addEventListener('click', handleNextBook);
    el.viewLeaderboardBtn.addEventListener('click', openLeaderboard);

    // Stats
    el.statsBtn.addEventListener('click', openStats);
    el.closeStats.addEventListener('click', closeStats);
    el.statsModal.querySelector('.modal-overlay').addEventListener('click', closeStats);

    // Leaderboard
    el.leaderboardBtn.addEventListener('click', openLeaderboard);
    el.closeLeaderboard.addEventListener('click', closeLeaderboard);
    el.leaderboardModal.querySelector('.modal-overlay').addEventListener('click', closeLeaderboard);

    el.lbTabs.addEventListener('click', e => {
      const btn = e.target.closest('.lb-tab');
      if (btn) renderLeaderboard(btn.dataset.lbTab);
    });

    // Initials
    el.initialsForm.addEventListener('submit', handleInitialsSubmit);

    // Escape closes modals (but NOT the required initials modal)
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeStats();
        closeLeaderboard();
      }
    });
  }

  // =============================================
  // INIT
  // =============================================

  function main() {
    state       = initGame();
    weeklyBooks = getWeeklyBooks(new Date());
    bindEvents();
    renderAll();
    startTimer();

    // Show initials modal if no initials stored yet
    if (!getInitials()) {
      showInitialsModal();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', main);
  } else {
    main();
  }

})();
