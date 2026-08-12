/**
 * CMMS-R Examination Web Application Logic
 * Personalized for Kate's Certification Success
 */

// Application State
const STATE = {
    currentTab: 'dashboard',
    quizMode: null, // 'mock', 'daily', 'topic', 'quick', 'missed', 'bookmarks'
    currentQuestions: [],
    currentIndex: 0,
    userAnswers: {}, // { [questionId]: selectedOptionIndex }
    flaggedQuestions: new Set(),
    eliminatedOptions: {}, // { [questionId]: Set of option indices }
    timerSeconds: 0,
    timerInterval: null,
    isInstantFeedback: false,
    quizFinished: false,
    soundEnabled: true,
    
    // Persistent stats
    history: [],
    missedQuestionIds: new Set(),
    bookmarkedIds: new Set(),
    streakCount: 1,
    lastDailyDate: null,
    flashcardIndex: 0,
    user: null,
    isDbConnected: false,
    authMode: 'login'
};

// Storage Keys
const STORAGE_KEY = 'CMMS_KATE_PREP_DATA_V1';
const AUTH_STORAGE_KEY = 'CMMS_KATE_PREP_AUTH_V1';
const SYNC_QUEUE_KEY = 'CMMS_KATE_PREP_SYNC_QUEUE_V1';

function userStorageKey() {
    return STATE.user ? `${STORAGE_KEY}_${STATE.user.userName}` : STORAGE_KEY;
}

function getAuthHeaders() {
    return STATE.user?.token ? { 'Authorization': `Bearer ${STATE.user.token}` } : {};
}

// Audio Chimes using Web Audio API (No external sound files required!)
const SoundFX = {
    ctx: null,
    init() {
        if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
    },
    playCorrect() {
        if (!STATE.soundEnabled) return;
        try {
            this.init();
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, this.ctx.currentTime); // D5
            osc.frequency.setValueAtTime(880.00, this.ctx.currentTime + 0.1); // A5
            gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.35);
        } catch (e) { console.warn(e); }
    },
    playWrong() {
        if (!STATE.soundEnabled) return;
        try {
            this.init();
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(220, this.ctx.currentTime);
            osc.frequency.setValueAtTime(164.81, this.ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + 0.35);
        } catch (e) { console.warn(e); }
    },
    playFanfare() {
        if (!STATE.soundEnabled) return;
        try {
            this.init();
            if (!this.ctx) return;
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C E G C
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.12);
                gain.gain.setValueAtTime(0.18, this.ctx.currentTime + idx * 0.12);
                gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.12 + 0.4);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(this.ctx.currentTime + idx * 0.12);
                osc.stop(this.ctx.currentTime + idx * 0.12 + 0.4);
            });
        } catch (e) { console.warn(e); }
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    renderHandbookGuide();
    if (restoreSession()) {
        startAuthenticatedSession();
    } else {
        showAuthOverlay();
    }
    window.addEventListener('online', () => initDatabaseSync());
});

function restoreSession() {
    try {
        const session = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY));
        if (session?.token && session?.userName) {
            STATE.user = session;
            return true;
        }
    } catch (e) { console.warn('Could not restore saved session.', e); }
    return false;
}

function startAuthenticatedSession() {
    loadStateFromStorage();
    checkDailyStreak();
    updateAccountUI();
    updateDashboardUI();
    initDatabaseSync();
}

function updateAccountUI() {
    const name = document.getElementById('account-name');
    if (name) name.textContent = STATE.user?.userName || 'Sign in';
}

function showAuthOverlay() {
    const overlay = document.getElementById('auth-overlay');
    if (overlay) {
        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
    }
}

function hideAuthOverlay() {
    const overlay = document.getElementById('auth-overlay');
    if (overlay) {
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
    }
}

function resetPersistentState() {
    STATE.history = [];
    STATE.missedQuestionIds = new Set();
    STATE.bookmarkedIds = new Set();
    STATE.streakCount = 1;
    STATE.lastDailyDate = null;
}

async function initDatabaseSync() {
    const statusChip = document.getElementById('db-status-chip');
    const statusText = document.getElementById('db-status-text');

    if (!STATE.user?.token) return;
    try {
        const res = await fetch('/api/progress', { headers: getAuthHeaders() });
        if (res.status === 401) {
            localStorage.removeItem(AUTH_STORAGE_KEY);
            STATE.user = null;
            resetPersistentState();
            updateAccountUI();
            showAuthOverlay();
            return;
        }
        if (res.ok) {
            const data = await res.json();
            if (data.success) {
                STATE.isDbConnected = true;
                if (statusChip) {
                    statusChip.className = "db-status-chip connected";
                    statusChip.title = "Connected to PostgreSQL via Drizzle ORM";
                }
                if (statusText) statusText.textContent = "PostgreSQL Online";

                // Merge DB state with local storage state
                const dbProg = data.progress;
                if (dbProg) {
                    if (dbProg.streakCount > STATE.streakCount) STATE.streakCount = dbProg.streakCount;
                    if (dbProg.lastDailyDate) STATE.lastDailyDate = dbProg.lastDailyDate;
                    if (Array.isArray(dbProg.missedQuestionIds)) dbProg.missedQuestionIds.forEach(id => STATE.missedQuestionIds.add(id));
                    if (Array.isArray(dbProg.bookmarkedQuestionIds)) dbProg.bookmarkedQuestionIds.forEach(id => STATE.bookmarkedIds.add(id));
                }

                await loadHistoryFromDb();
                await flushSyncQueue();
            } else {
                throw new Error("No database profile returned");
            }
        } else {
            throw new Error("API route offline");
        }
    } catch (e) {
        console.warn("PostgreSQL connection offline. App running in offline LocalStorage mode.", e);
        STATE.isDbConnected = false;
        if (statusChip) {
            statusChip.className = "db-status-chip disconnected";
            statusChip.title = "Running locally using LocalStorage fallback";
        }
        if (statusText) statusText.textContent = "Local Mode";
    }

    // Refresh display values after sync
    const streakEl = document.getElementById('kate-streak-val');
    if (streakEl) streakEl.textContent = STATE.streakCount;
    updateDashboardUI();
}

async function pushProgressToDb() {
    queueSyncOperation('progress', {
        streakCount: STATE.streakCount,
        lastDailyDate: STATE.lastDailyDate,
        missedQuestionIds: Array.from(STATE.missedQuestionIds),
        bookmarkedQuestionIds: Array.from(STATE.bookmarkedIds)
    });
    return flushSyncQueue();
}

function syncQueueKey() { return STATE.user ? `${SYNC_QUEUE_KEY}_${STATE.user.userName}` : SYNC_QUEUE_KEY; }

// Keep offline syncing compatible with HTTP/local environments and older browsers.
function createClientId() {
    return globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
        ? globalThis.crypto.randomUUID()
        : String(Date.now()) + "-" + Math.random().toString(16).slice(2) + "-" + Math.random().toString(16).slice(2);
}

function getSyncQueue() {
    try { return JSON.parse(localStorage.getItem(syncQueueKey()) || '[]'); }
    catch { return []; }
}

function queueSyncOperation(type, payload) {
    if (!STATE.user) return;
    const queue = getSyncQueue();
    // Progress is a snapshot: retaining only its latest form avoids stale overwrites.
    if (type === 'progress') {
        const previous = queue.findIndex(item => item.type === 'progress');
        if (previous >= 0) queue.splice(previous, 1);
    }
    queue.push({ id: createClientId(), type, payload, queuedAt: new Date().toISOString() });
    localStorage.setItem(syncQueueKey(), JSON.stringify(queue));
}

async function flushSyncQueue() {
    if (!STATE.isDbConnected || !STATE.user?.token || !navigator.onLine) return;
    const queue = getSyncQueue();
    const remaining = [];
    for (const item of queue) {
        try {
            const endpoint = item.type === 'result' ? '/api/results' : '/api/progress';
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
                body: JSON.stringify(item.payload)
            });
            if (!response.ok) throw new Error(`Sync request failed (${response.status})`);
        } catch (error) {
            remaining.push(item);
            console.warn('Sync is queued until the connection is available.', error);
        }
    }
    localStorage.setItem(syncQueueKey(), JSON.stringify(remaining));
}

async function loadHistoryFromDb() {
    if (!STATE.isDbConnected) return;
    try {
        const res = await fetch('/api/results', { headers: getAuthHeaders() });
        if (res.ok) {
            const data = await res.json();
            if (data.success && Array.isArray(data.history)) {
                // Merge history (remove duplicates based on date)
                const localIds = new Set(STATE.history.map(h => h.clientSyncId).filter(Boolean));
                const localDates = new Set(STATE.history.map(h => h.date));
                data.history.forEach(h => {
                    const completedDate = h.completedAt || h.date;
                    if ((!h.clientSyncId || !localIds.has(h.clientSyncId)) && !localDates.has(completedDate)) {
                        STATE.history.push({
                            date: completedDate,
                            clientSyncId: h.clientSyncId,
                            mode: h.mode,
                            total: h.totalQuestions || h.total,
                            correct: h.correctCount || h.correct,
                            scorePercent: h.scorePercent,
                            passed: h.passed,
                            categoryBreakdown: h.categoryBreakdown
                        });
                    }
                });
                // Sort history descending by date
                STATE.history.sort((a, b) => new Date(b.date) - new Date(a.date));
            }
        }
    } catch (e) {
        console.error("Failed to load history from database", e);
    }
}

// Load persistent data
function loadStateFromStorage() {
    try {
        const raw = localStorage.getItem(userStorageKey());
        if (raw) {
            const data = JSON.parse(raw);
            STATE.history = data.history || [];
            STATE.missedQuestionIds = new Set(data.missedQuestionIds || []);
            STATE.bookmarkedIds = new Set(data.bookmarkedIds || []);
            STATE.streakCount = data.streakCount || 1;
            STATE.lastDailyDate = data.lastDailyDate || null;
            if (data.theme) {
                document.documentElement.setAttribute('data-theme', data.theme);
            }
        }
    } catch (e) {
        console.error('Failed to load state from localStorage', e);
    }
}

// Save state to localStorage & PostgreSQL
function saveStateToStorage() {
    try {
        const payload = {
            history: STATE.history,
            missedQuestionIds: Array.from(STATE.missedQuestionIds),
            bookmarkedIds: Array.from(STATE.bookmarkedIds),
            streakCount: STATE.streakCount,
            lastDailyDate: STATE.lastDailyDate,
            theme: document.documentElement.getAttribute('data-theme') || 'light'
        };
        localStorage.setItem(userStorageKey(), JSON.stringify(payload));
        pushProgressToDb();
    } catch (e) {
        console.error('Failed to save state to localStorage', e);
    }
}

// Check Daily Streak
function checkDailyStreak() {
    const today = new Date().toISOString().split('T')[0];
    if (STATE.lastDailyDate) {
        const lastDate = new Date(STATE.lastDailyDate);
        const currDate = new Date(today);
        const diffDays = Math.round((currDate - lastDate) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
            // Consecutive day
        } else if (diffDays > 1) {
            // Streak broken
            STATE.streakCount = 1;
        }
    }
    const streakEl = document.getElementById('kate-streak-val');
    if (streakEl) streakEl.textContent = STATE.streakCount;
}

// Event Listeners setup
function setupEventListeners() {
    const authForm = document.getElementById('auth-form');
    if (authForm) authForm.addEventListener('submit', submitAuthentication);
    const authSwitch = document.getElementById('auth-switch');
    if (authSwitch) authSwitch.addEventListener('click', () => {
        STATE.authMode = STATE.authMode === 'login' ? 'register' : 'login';
        updateAuthForm();
    });
    const accountButton = document.getElementById('btn-account');
    if (accountButton) accountButton.addEventListener('click', () => {
        if (STATE.user) logout();
        else showAuthOverlay();
    });
    // Navigation tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            switchTab(target);
        });
    });

    // Theme toggle
    const themeBtn = document.getElementById('btn-toggle-theme');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            saveStateToStorage();
        });
    }

    // Sound toggle
    const soundBtn = document.getElementById('btn-toggle-sound');
    if (soundBtn) {
        soundBtn.addEventListener('click', () => {
            STATE.soundEnabled = !STATE.soundEnabled;
            soundBtn.innerHTML = STATE.soundEnabled ? '🔔' : '🔕';
            soundBtn.title = STATE.soundEnabled ? 'Sound On' : 'Sound Muted';
        });
    }

    // Export / Import Data
    const exportBtn = document.getElementById('btn-export-data');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportUserData);
    }
    const importInput = document.getElementById('import-file-input');
    if (importInput) {
        importInput.addEventListener('change', importUserData);
    }
}

function updateAuthForm() {
    const registering = STATE.authMode === 'register';
    document.getElementById('auth-title').textContent = registering ? 'Create your account' : 'Welcome back';
    document.getElementById('auth-description').textContent = registering
        ? 'Create an account to sync your study progress securely.'
        : 'Sign in to keep your study progress synced across devices.';
    document.getElementById('auth-submit').textContent = registering ? 'Create account' : 'Sign in';
    document.getElementById('auth-switch').textContent = registering ? 'Already have an account? Sign in' : 'New here? Create an account';
    document.getElementById('auth-error').textContent = '';
}

async function submitAuthentication(event) {
    event.preventDefault();
    const userName = document.getElementById('auth-username').value.trim();
    const password = document.getElementById('auth-password').value;
    const error = document.getElementById('auth-error');
    const submit = document.getElementById('auth-submit');
    submit.disabled = true;
    error.textContent = '';
    try {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: STATE.authMode, userName, password })
        });
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.error || 'Unable to sign in.');
        STATE.user = { userName: data.user.userName, token: data.token };
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(STATE.user));
        resetPersistentState();
        hideAuthOverlay();
        startAuthenticatedSession();
    } catch (err) {
        error.textContent = navigator.onLine ? err.message : 'You are offline. Connect once to sign in or create an account.';
    } finally {
        submit.disabled = false;
    }
}

function logout() {
    if (!confirm(`Sign out of ${STATE.user.userName} on this device? Your offline changes have been kept locally.`)) return;
    localStorage.removeItem(AUTH_STORAGE_KEY);
    STATE.user = null;
    STATE.isDbConnected = false;
    resetPersistentState();
    updateAccountUI();
    updateDashboardUI();
    showAuthOverlay();
}

// Tab Switching
function switchTab(tabId) {
    STATE.currentTab = tabId;
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    document.querySelectorAll('.tab-content-pane').forEach(pane => {
        pane.style.display = pane.id === `tab-${tabId}` ? 'block' : 'none';
    });

    if (tabId === 'dashboard') updateDashboardUI();
    if (tabId === 'flashcards') renderFlashcard();
    if (tabId === 'analytics') renderAnalytics();
    if (tabId === 'handbook') renderHandbookGuide();
}

// Update Dashboard Statistics & Quick Views
function updateDashboardUI() {
    const totalTaken = STATE.history.length;
    let avgScore = 0;
    if (totalTaken > 0) {
        const sum = STATE.history.reduce((acc, h) => acc + h.scorePercent, 0);
        avgScore = Math.round(sum / totalTaken);
    }

    const missedCount = STATE.missedQuestionIds.size;
    const bookmarkCount = STATE.bookmarkedIds.size;

    document.getElementById('stat-total-exams').textContent = totalTaken;
    document.getElementById('stat-avg-score').textContent = `${avgScore}%`;
    document.getElementById('stat-missed-count').textContent = missedCount;
    document.getElementById('stat-bookmark-count').textContent = bookmarkCount;

    // Readiness score calculation
    let readiness = 0;
    if (totalTaken === 0) {
        readiness = 15;
    } else {
        readiness = Math.min(100, Math.round((avgScore * 0.7) + (Math.min(totalTaken, 10) * 2.5) + (Math.max(0, 10 - missedCount))));
    }
    document.getElementById('kate-readiness-percent').textContent = `${readiness}%`;

    // Render category topic cards for practice
    const categoryGrid = document.getElementById('category-picker-grid');
    const topicsGrid = document.getElementById('topics-drill-grid');
    
    function populateGrid(targetEl) {
        if (!targetEl) return;
        targetEl.innerHTML = '';
        Object.entries(CMMS_CATEGORIES).forEach(([key, name]) => {
            const count = CMMS_QUESTION_BANK.filter(q => q.category === name).length;
            const card = document.createElement('div');
            card.className = 'action-card';
            card.innerHTML = `
                <div class="card-icon">📂</div>
                <div class="card-title">${name}</div>
                <div class="card-desc">${count} Comprehensive Exam Questions</div>
                <div class="card-footer">
                    <span>Practice Domain</span>
                    <span>➔</span>
                </div>
            `;
            card.onclick = () => startQuiz('topic', name);
            targetEl.appendChild(card);
        });
    }

    populateGrid(categoryGrid);
    populateGrid(topicsGrid);
}

// Start Quiz Session with Complete Randomization
// Start Quiz Session with Complete Randomization
async function startQuiz(mode, param = null) {
    clearInterval(STATE.timerInterval);
    STATE.quizMode = mode;
    STATE.currentIndex = 0;
    STATE.userAnswers = {};
    STATE.flaggedQuestions = new Set();
    STATE.eliminatedOptions = {};
    STATE.quizFinished = false;

    let questionSet = [];
    let timerMinutes = 0;

    // Show loading spinner/message on quiz screen
    document.getElementById('quiz-question-text').textContent = "Shuffling and loading questions from database...";
    document.getElementById('quiz-options-container').innerHTML = '';
    document.querySelectorAll('.tab-content-pane').forEach(p => p.style.display = 'none');
    document.getElementById('quiz-active-screen').style.display = 'block';

    // Set configuration variables
    let fetchCategory = null;
    let fetchCount = 25;
    if (mode === 'daily') {
        STATE.isInstantFeedback = true;
        fetchCount = 25;
        timerMinutes = 30;
    } else if (mode === 'mock') {
        const count = param || 50;
        STATE.isInstantFeedback = false; // Official exam mode
        fetchCount = count;
        timerMinutes = count === 100 ? 120 : (count === 75 ? 90 : 60);
    } else if (mode === 'topic') {
        STATE.isInstantFeedback = true;
        fetchCategory = param;
        fetchCount = 50;
        timerMinutes = 0;
    } else if (mode === 'quick10') {
        STATE.isInstantFeedback = true;
        fetchCount = 10;
        timerMinutes = 12;
    } else if (mode === 'quick25') {
        STATE.isInstantFeedback = true;
        fetchCount = 25;
        timerMinutes = 30;
    } else if (mode === 'missed') {
        STATE.isInstantFeedback = true;
        timerMinutes = 0;
    } else if (mode === 'bookmarks') {
        STATE.isInstantFeedback = true;
        timerMinutes = 0;
    }

    try {
        if (mode === 'missed') {
            const missedPool = CMMS_QUESTION_BANK.filter(q => STATE.missedQuestionIds.has(q.id));
            if (missedPool.length === 0) {
                alert("Awesome job, Kate! You currently have 0 missed questions! Take a mock exam to test your skills.");
                switchTab('dashboard');
                return;
            }
            questionSet = getRandomizedQuiz(missedPool.length).filter(q => STATE.missedQuestionIds.has(q.id));
        } else if (mode === 'bookmarks') {
            const bookmarkedPool = CMMS_QUESTION_BANK.filter(q => STATE.bookmarkedIds.has(q.id));
            if (bookmarkedPool.length === 0) {
                alert("You don't have any bookmarked questions yet! Bookmark tricky questions while practicing.");
                switchTab('dashboard');
                return;
            }
            questionSet = getRandomizedQuiz(bookmarkedPool.length).filter(q => STATE.bookmarkedIds.has(q.id));
        } else {
            // Fetch from API
            const categoryParam = fetchCategory ? `&category=${encodeURIComponent(fetchCategory)}` : '';
            const res = await fetch(`/api/questions?count=${fetchCount}${categoryParam}`);
            if (res.ok) {
                const data = await res.json();
                questionSet = data.questions || [];
            } else {
                throw new Error("Failed to load from API");
            }
        }
    } catch (e) {
        console.warn("API load failed, falling back to local dataset", e);
        // Fallback to local
        if (mode === 'topic') {
            questionSet = getRandomizedQuiz(50, param);
        } else {
            questionSet = getRandomizedQuiz(fetchCount);
        }
    }

    if (!questionSet || questionSet.length === 0) {
        questionSet = getRandomizedQuiz(25);
    }

    STATE.currentQuestions = questionSet;

    // Setup Timer
    STATE.timerSeconds = timerMinutes * 60;
    const timerEl = document.getElementById('quiz-timer-display');
    if (timerMinutes > 0) {
        timerEl.style.display = 'flex';
        updateTimerDisplay();
        STATE.timerInterval = setInterval(() => {
            STATE.timerSeconds--;
            updateTimerDisplay();
            if (STATE.timerSeconds <= 0) {
                clearInterval(STATE.timerInterval);
                alert("Time is up! Submitting your exam now.");
                submitQuiz();
            }
        }, 1000);
    } else {
        timerEl.style.display = 'none';
    }

    renderCurrentQuestion();
    renderQuestionPalette();
}

// Timer display updater
function updateTimerDisplay() {
    const mins = Math.floor(STATE.timerSeconds / 60);
    const secs = STATE.timerSeconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const timerText = document.getElementById('quiz-timer-text');
    const timerWrap = document.getElementById('quiz-timer-display');
    if (timerText) timerText.textContent = formatted;
    if (timerWrap) {
        timerWrap.classList.toggle('warning', STATE.timerSeconds < 300 && STATE.timerSeconds > 0);
    }
}

// Render Current Question
function renderCurrentQuestion() {
    const q = STATE.currentQuestions[STATE.currentIndex];
    if (!q) return;

    // Progress Bar
    const progressPercent = ((STATE.currentIndex + 1) / STATE.currentQuestions.length) * 100;
    document.getElementById('quiz-progress-bar').style.width = `${progressPercent}%`;
    document.getElementById('quiz-q-indicator').textContent = `Question ${STATE.currentIndex + 1} of ${STATE.currentQuestions.length}`;

    // Meta & Category
    document.getElementById('quiz-category-tag').textContent = q.category;

    // Bookmark & Flag buttons
    const bookmarkBtn = document.getElementById('btn-bookmark-q');
    const isBookmarked = STATE.bookmarkedIds.has(q.id);
    bookmarkBtn.innerHTML = isBookmarked ? '★ Bookmarked' : '☆ Bookmark';
    bookmarkBtn.classList.toggle('active', isBookmarked);

    const flagBtn = document.getElementById('btn-flag-q');
    const isFlagged = STATE.flaggedQuestions.has(STATE.currentIndex);
    flagBtn.innerHTML = isFlagged ? '🚩 Flagged' : '🏳️ Flag';
    flagBtn.classList.toggle('active', isFlagged);

    // Question Text
    document.getElementById('quiz-question-text').textContent = q.question;

    // Options Rendering
    const optionsContainer = document.getElementById('quiz-options-container');
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    const selectedAnswer = STATE.userAnswers[q.id];
    const isAnswered = selectedAnswer !== undefined;
    const eliminatedSet = STATE.eliminatedOptions[q.id] || new Set();

    q.options.forEach((optText, optIdx) => {
        const optBtn = document.createElement('div');
        optBtn.className = 'option-btn';
        if (selectedAnswer === optIdx) optBtn.classList.add('selected');
        if (eliminatedSet.has(optIdx)) optBtn.classList.add('eliminated');

        // Instant feedback styling
        if (STATE.isInstantFeedback && isAnswered) {
            optBtn.classList.add('locked');
            if (optIdx === q.correct) {
                optBtn.classList.add('correct');
            } else if (selectedAnswer === optIdx) {
                optBtn.classList.add('wrong');
            }
        }

        optBtn.innerHTML = `
            <div class="option-letter">${letters[optIdx]}</div>
            <div class="option-text">${optText}</div>
            <button class="btn-strike" title="Eliminate option" onclick="toggleEliminate(event, '${q.id}', ${optIdx})">✕</button>
        `;

        optBtn.onclick = (e) => {
            if (e.target.classList.contains('btn-strike')) return;
            if (STATE.isInstantFeedback && isAnswered) return;
            selectAnswer(q.id, optIdx);
        };

        optionsContainer.appendChild(optBtn);
    });

    // Explanation Box (Instant feedback or post-submission)
    const explanationBox = document.getElementById('quiz-explanation-box');
    if ((STATE.isInstantFeedback && isAnswered) || STATE.quizFinished) {
        explanationBox.style.display = 'block';
        const isCorrect = selectedAnswer === q.correct;
        explanationBox.innerHTML = `
            <div class="explanation-title">${isCorrect ? '✅ Correct Answer!' : '❌ Explanation & Rationale'}</div>
            <div class="explanation-body">${q.explanation}</div>
            <div class="explanation-ref">📖 ${q.reference}</div>
        `;
    } else {
        explanationBox.style.display = 'none';
    }

    // Update Navigation buttons
    document.getElementById('btn-prev-q').disabled = STATE.currentIndex === 0;
    const nextBtn = document.getElementById('btn-next-q');
    if (STATE.currentIndex === STATE.currentQuestions.length - 1) {
        nextBtn.innerHTML = 'Finish & Submit ➔';
        nextBtn.onclick = handleQuizContinue;
    } else {
        nextBtn.innerHTML = 'Next ➔';
        nextBtn.onclick = handleQuizContinue;
    }

    renderQuestionPalette();
}

// Option Elimination (Strike-through tool)
function toggleEliminate(e, qId, optIdx) {
    e.stopPropagation();
    if (!STATE.eliminatedOptions[qId]) {
        STATE.eliminatedOptions[qId] = new Set();
    }
    const set = STATE.eliminatedOptions[qId];
    if (set.has(optIdx)) {
        set.delete(optIdx);
    } else {
        set.add(optIdx);
    }
    renderCurrentQuestion();
}

// User selects an answer
function selectAnswer(qId, optIdx) {
    const q = STATE.currentQuestions[STATE.currentIndex];
    STATE.userAnswers[qId] = optIdx;

    if (STATE.isInstantFeedback) {
        if (optIdx === q.correct) {
            SoundFX.playCorrect();
            STATE.missedQuestionIds.delete(qId);
        } else {
            SoundFX.playWrong();
            STATE.missedQuestionIds.add(qId);
        }
        saveStateToStorage();
    }

    renderCurrentQuestion();
    renderQuestionPalette();
}

// Bookmark Question toggle
function toggleBookmarkCurrent() {
    const q = STATE.currentQuestions[STATE.currentIndex];
    if (!q) return;
    if (STATE.bookmarkedIds.has(q.id)) {
        STATE.bookmarkedIds.delete(q.id);
    } else {
        STATE.bookmarkedIds.add(q.id);
    }
    saveStateToStorage();
    renderCurrentQuestion();
}

// Flag Question toggle
function toggleFlagCurrent() {
    if (STATE.flaggedQuestions.has(STATE.currentIndex)) {
        STATE.flaggedQuestions.delete(STATE.currentIndex);
    } else {
        STATE.flaggedQuestions.add(STATE.currentIndex);
    }
    renderCurrentQuestion();
}

// Question Navigation
function prevQuestion() {
    if (STATE.currentIndex > 0) {
        STATE.currentIndex--;
        renderCurrentQuestion();
    }
}

function nextQuestion() {
    if (STATE.currentIndex < STATE.currentQuestions.length - 1) {
        STATE.currentIndex++;
        renderCurrentQuestion();
    }
}

function handleQuizContinue(event) {
    event?.preventDefault();
    if (STATE.quizFinished || !STATE.currentQuestions.length) return;
    if (STATE.currentIndex === STATE.currentQuestions.length - 1) {
        submitQuiz();
    } else {
        nextQuestion();
    }
}

function jumpToQuestion(idx) {
    STATE.currentIndex = idx;
    renderCurrentQuestion();
}

// Render Question Palette Grid
function renderQuestionPalette() {
    const palette = document.getElementById('quiz-palette-grid');
    if (!palette) return;
    palette.innerHTML = '';

    STATE.currentQuestions.forEach((q, idx) => {
        const item = document.createElement('div');
        item.className = 'palette-item';
        item.textContent = idx + 1;

        if (idx === STATE.currentIndex) item.classList.add('current');
        if (STATE.userAnswers[q.id] !== undefined) item.classList.add('answered');
        if (STATE.flaggedQuestions.has(idx)) item.classList.add('flagged');

        item.onclick = () => jumpToQuestion(idx);
        palette.appendChild(item);
    });
}

// Submit Quiz & Generate Score Results
async function submitQuiz() {
    if (STATE.quizFinished) return;
    clearInterval(STATE.timerInterval);
    STATE.quizFinished = true;

    let correctCount = 0;
    const categoryStats = {};

    STATE.currentQuestions.forEach(q => {
        const userAns = STATE.userAnswers[q.id];
        const isCorrect = userAns === q.correct;

        if (!categoryStats[q.category]) {
            categoryStats[q.category] = { total: 0, correct: 0 };
        }
        categoryStats[q.category].total++;

        if (isCorrect) {
            correctCount++;
            categoryStats[q.category].correct++;
            STATE.missedQuestionIds.delete(q.id);
        } else {
            STATE.missedQuestionIds.add(q.id);
        }
    });

    const total = STATE.currentQuestions.length;
    const scorePercent = Math.round((correctCount / total) * 100);
    const passed = scorePercent >= 75; // Official CPACE 75% standard

    // Record Exam Attempt
    const attemptRecord = {
        date: new Date().toISOString(),
        clientSyncId: createClientId(),
        mode: STATE.quizMode,
        total,
        correct: correctCount,
        scorePercent,
        passed
    };
    STATE.history.unshift(attemptRecord);

    // If daily challenge completed, increment streak
    if (STATE.quizMode === 'daily') {
        const today = new Date().toISOString().split('T')[0];
        if (STATE.lastDailyDate !== today) {
            STATE.streakCount++;
            STATE.lastDailyDate = today;
        }
    }

    saveStateToStorage();

    // This remains in local storage first, then is delivered when online.
    queueSyncOperation('result', {
        clientSyncId: attemptRecord.clientSyncId,
        mode: STATE.quizMode,
        totalQuestions: total,
        correctCount,
        scorePercent,
        passed,
        categoryBreakdown: categoryStats
    });
    flushSyncQueue();

    // Display Results View
    document.getElementById('quiz-active-screen').style.display = 'none';
    const resultsPane = document.getElementById('quiz-results-screen');
    resultsPane.style.display = 'block';

    if (passed) {
        SoundFX.playFanfare();
        triggerConfetti();
    }

    document.getElementById('results-icon').textContent = passed ? '🏆' : '📚';
    document.getElementById('results-heading').textContent = passed ? 'Outstanding Work, Kate! Exam Passed!' : 'Keep Going, Kate! Solid Practice Session!';
    document.getElementById('results-score-val').textContent = scorePercent;
    document.getElementById('results-correct-tally').textContent = `${correctCount} of ${total} Questions Correct`;

    const verdictEl = document.getElementById('results-verdict-badge');
    verdictEl.className = `results-verdict ${passed ? 'pass' : 'fail'}`;
    verdictEl.textContent = passed ? `PASSED (Standard: 75% | Kate: ${scorePercent}%)` : `NEEDS REVIEW (Standard: 75% | Kate: ${scorePercent}%)`;

    // Category breakdown
    const breakdownContainer = document.getElementById('results-domain-breakdown');
    breakdownContainer.innerHTML = '';
    Object.entries(categoryStats).forEach(([catName, stats]) => {
        const catPct = Math.round((stats.correct / stats.total) * 100);
        const box = document.createElement('div');
        box.className = 'domain-score-box';
        box.innerHTML = `
            <div class="domain-score-header">
                <span>${catName}</span>
                <span>${stats.correct}/${stats.total} (${catPct}%)</span>
            </div>
            <div class="progress-bar-container">
                <div class="progress-bar-fill" style="width: ${catPct}%; background: ${catPct >= 75 ? 'var(--success)' : 'var(--danger)'};"></div>
            </div>
        `;
        breakdownContainer.appendChild(box);
    });

    // Show Certificate Button if Passed
    const certBtn = document.getElementById('btn-view-certificate');
    certBtn.style.display = passed ? 'inline-flex' : 'none';
}

// Interactive 3D Flashcards
function renderFlashcard() {
    const list = CMMS_STUDY_MATERIAL.flashcards;
    if (!list || list.length === 0) return;

    if (STATE.flashcardIndex >= list.length) STATE.flashcardIndex = 0;
    if (STATE.flashcardIndex < 0) STATE.flashcardIndex = list.length - 1;

    const card = list[STATE.flashcardIndex];
    document.getElementById('flashcard-q').textContent = card.front;
    document.getElementById('flashcard-a').textContent = card.back;
    document.getElementById('flashcard-count-text').textContent = `Card ${STATE.flashcardIndex + 1} of ${list.length}`;

    const cardEl = document.getElementById('active-flashcard');
    cardEl.classList.remove('flipped');
}

function flipActiveCard() {
    const cardEl = document.getElementById('active-flashcard');
    cardEl.classList.toggle('flipped');
}

function nextFlashcard() {
    STATE.flashcardIndex++;
    renderFlashcard();
}

function prevFlashcard() {
    STATE.flashcardIndex--;
    renderFlashcard();
}

// Analytics Screen Renderer
function renderAnalytics() {
    const totalExams = STATE.history.length;
    document.getElementById('analytics-total-tests').textContent = totalExams;

    if (totalExams === 0) {
        document.getElementById('analytics-recent-history').innerHTML = '<p style="color: var(--text-muted);">No completed mock tests yet. Take an exam to view detailed history.</p>';
        return;
    }

    const historyContainer = document.getElementById('analytics-recent-history');
    historyContainer.innerHTML = '';

    STATE.history.slice(0, 10).forEach(h => {
        const item = document.createElement('div');
        item.style.display = 'flex';
        item.style.justifyContent = 'space-between';
        item.style.alignItems = 'center';
        item.style.padding = '0.75rem 1rem';
        item.style.background = 'var(--bg-subtle)';
        item.style.borderRadius = 'var(--radius-sm)';
        item.style.marginBottom = '0.5rem';
        item.style.border = '1px solid var(--border)';

        const d = new Date(h.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        item.innerHTML = `
            <div>
                <strong style="text-transform: capitalize;">${h.mode} Exam</strong>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${d}</div>
            </div>
            <div style="font-weight: 800; font-size: 1.1rem; color: ${h.passed ? 'var(--success)' : 'var(--danger)'};">
                ${h.scorePercent}% (${h.correct}/${h.total})
            </div>
        `;
        historyContainer.appendChild(item);
    });
}

// Handbook Guide & Cheatsheet Renderer
function renderHandbookGuide() {
    const guideContainer = document.getElementById('handbook-frameworks-list');
    if (!guideContainer) return;
    guideContainer.innerHTML = '';

    CMMS_STUDY_MATERIAL.frameworks.forEach(fw => {
        const card = document.createElement('div');
        card.className = 'action-card';
        card.style.cursor = 'default';
        card.style.marginBottom = '1.25rem';

        let innerContent = `
            <div class="card-title" style="color: var(--primary); font-size: 1.25rem;">${fw.name}</div>
            <div class="card-desc" style="margin-bottom: 1rem;">${fw.description || ''}</div>
        `;

        if (fw.quadrants) {
            innerContent += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.75rem;">';
            fw.quadrants.forEach(q => {
                innerContent += `
                    <div style="background: var(--bg-subtle); padding: 0.85rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
                        <strong style="color: var(--text-main);">${q.title}</strong>
                        <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.3rem;">${q.subtitle}</div>
                        <div style="font-size: 0.85rem;">${q.details}</div>
                    </div>
                `;
            });
            innerContent += '</div>';
        } else if (fw.items) {
            innerContent += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.75rem;">';
            fw.items.forEach(it => {
                innerContent += `
                    <div style="background: var(--bg-subtle); padding: 0.85rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
                        <strong style="color: var(--primary);">${it.p}</strong>
                        <div style="font-size: 0.85rem; margin-top: 0.25rem;">${it.desc}</div>
                    </div>
                `;
            });
            innerContent += '</div>';
        } else if (fw.steps) {
            innerContent += '<div style="display: flex; flex-direction: column; gap: 0.5rem;">';
            fw.steps.forEach(st => {
                innerContent += `
                    <div style="background: var(--bg-subtle); padding: 0.75rem 1rem; border-radius: var(--radius-sm); border-left: 3px solid var(--primary);">
                        <strong>${st.step || st.stage || ''}</strong>: <span style="font-size: 0.9rem;">${st.desc}</span>
                    </div>
                `;
            });
            innerContent += '</div>';
        }

        card.innerHTML = innerContent;
        guideContainer.appendChild(card);
    });

    // Render Formulas
    const formulaContainer = document.getElementById('handbook-formulas-list');
    if (formulaContainer) {
        formulaContainer.innerHTML = '';
        CMMS_STUDY_MATERIAL.formulas.forEach(f => {
            const fBox = document.createElement('div');
            fBox.className = 'domain-score-box';
            fBox.innerHTML = `
                <div style="font-weight: 700; color: var(--primary); margin-bottom: 0.25rem;">${f.name}</div>
                <code style="background: var(--bg-card); display: block; padding: 0.5rem; border-radius: 6px; font-weight: 700; color: var(--text-main); margin-bottom: 0.4rem;">${f.formula}</code>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Example: ${f.example}</div>
            `;
            formulaContainer.appendChild(fBox);
        });
    }
}

// Certificate Modal
function openCertificateModal() {
    const todayStr = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    document.getElementById('cert-date-display').textContent = todayStr;
    document.getElementById('certificate-modal').classList.add('active');
}

function closeCertificateModal() {
    document.getElementById('certificate-modal').classList.remove('active');
}

function printCertificate() {
    window.print();
}

// Confetti Effect (Lightweight Canvas Animation)
function triggerConfetti() {
    const count = 120;
    const container = document.body;
    for (let i = 0; i < count; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'fixed';
        conf.style.width = `${Math.random() * 9 + 5}px`;
        conf.style.height = `${Math.random() * 9 + 5}px`;
        conf.style.backgroundColor = ['#10b981', '#f59e0b', '#3b82f6', '#ec4899', '#8b5cf6'][Math.floor(Math.random() * 5)];
        conf.style.left = `${Math.random() * 100}vw`;
        conf.style.top = '-10px';
        conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        conf.style.zIndex = '9999';
        conf.style.pointerEvents = 'none';
        conf.style.transform = `rotate(${Math.random() * 360}deg)`;
        conf.style.transition = `transform ${Math.random() * 2 + 2}s linear, top ${Math.random() * 2 + 2}s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity ${Math.random() * 2 + 2}s ease`;
        container.appendChild(conf);

        setTimeout(() => {
            conf.style.top = '105vh';
            conf.style.transform = `rotate(${Math.random() * 720}deg) scale(${Math.random() * 0.5 + 0.5})`;
            conf.style.opacity = '0';
        }, 30);

        setTimeout(() => conf.remove(), 4000);
    }
}

// Export User Data
function exportUserData() {
    const payload = {
        history: STATE.history,
        missedQuestionIds: Array.from(STATE.missedQuestionIds),
        bookmarkedIds: Array.from(STATE.bookmarkedIds),
        streakCount: STATE.streakCount,
        lastDailyDate: STATE.lastDailyDate
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KATE_CMMS_PREP_BACKUP_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Import User Data
function importUserData(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            if (data.history) STATE.history = data.history;
            if (data.missedQuestionIds) STATE.missedQuestionIds = new Set(data.missedQuestionIds);
            if (data.bookmarkedIds) STATE.bookmarkedIds = new Set(data.bookmarkedIds);
            if (data.streakCount) STATE.streakCount = data.streakCount;
            if (data.lastDailyDate) STATE.lastDailyDate = data.lastDailyDate;
            saveStateToStorage();
            updateDashboardUI();
            alert("Progress imported successfully! Welcome back, Kate!");
        } catch (err) {
            alert("Invalid backup JSON file.");
        }
    };
    reader.readAsText(file);
}
