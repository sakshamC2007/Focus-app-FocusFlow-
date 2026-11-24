// =========================================================================
// 1. STATE & CONSTANTS
// =========================================================================
const STORAGE_KEY = 'focusflow_sanctuary_v2';
const PEBBLE_CIRCUMFERENCE = 816;
const DAILY_GOAL_MINS = 120;

const GITA_QUOTES = [
  { text: "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.", author: "Bhagavad Gita 2.47" },
  { text: "Perform your duty equipoised, abandoning all attachment to success or failure. Such equanimity is called Yoga.", author: "Bhagavad Gita 2.48" },
  { text: "Yoga is skill and excellence in action.", author: "Bhagavad Gita 2.50" },
  { text: "One must elevate, not degrade, oneself by one's own mind. The mind alone is the friend of the self, and the mind alone is the enemy.", author: "Bhagavad Gita 6.5" },
  { text: "For one who has conquered the mind, the mind is the best of friends; but for one who has failed to do so, the mind remains the greatest enemy.", author: "Bhagavad Gita 6.6" },
  { text: "As a lamp in a windless place does not flicker, so the disciplined mind of a yogi remains steady in meditation.", author: "Bhagavad Gita 6.19" },
  { text: "Undoubtedly, the mind is restless and difficult to restrain, yet by constant practice and detachment it can be mastered.", author: "Bhagavad Gita 6.35" },
  { text: "A person who is not disturbed by the incessant flow of desires—that enter like rivers into the ocean, which is ever being filled yet remains still—can alone achieve peace.", author: "Bhagavad Gita 2.70" },
  { text: "There is no loss or diminution in this endeavor, and even a little advancement on this path protects one from great fear.", author: "Bhagavad Gita 2.40" },
  { text: "In this path, the resolute intellect is single-pointed and focused; the thoughts of the irresolute are many-branched and endless.", author: "Bhagavad Gita 2.41" },
  { text: "From anger arises delusion; from delusion, bewilderment of memory; when memory is bewildered, intelligence is lost.", author: "Bhagavad Gita 2.63" },
  { text: "One who restrains the senses and focuses the mind with steady wisdom attains inner tranquility.", author: "Bhagavad Gita 2.61" },
  { text: "Perform your obligatory duty, for action is indeed superior to inaction.", author: "Bhagavad Gita 3.8" },
  { text: "Whatever action a great person performs, common people follow; whatever standards they set, the world pursues.", author: "Bhagavad Gita 3.21" },
  { text: "Therefore, without attachment, constantly perform the work that must be done; by working without attachment, one attains the Supreme.", author: "Bhagavad Gita 3.19" },
  { text: "In this world, there is nothing as purifying as true knowledge.", author: "Bhagavad Gita 4.38" },
  { text: "One who has faith, is absorbed in wisdom, and has mastered the senses quickly attains supreme peace.", author: "Bhagavad Gita 4.39" },
  { text: "Little by little, through patience and steadfast intellect, let the mind become still and established in the Self.", author: "Bhagavad Gita 6.25" },
  { text: "Wherever the restless and unsteady mind wanders away, one should gently bring it back under the control of the Self.", author: "Bhagavad Gita 6.26" },
  { text: "For one who is temperate in eating and recreation, balanced in work, and regulated in sleep, discipline brings freedom from sorrow.", author: "Bhagavad Gita 6.17" },
  { text: "With mind and intellect dedicated to the highest goal, steadfast in faith, one's impurities are cleansed by wisdom.", author: "Bhagavad Gita 5.17" },
  { text: "Determination that is unwavering, sustained through concentration of mind and life-breath, is determination in goodness.", author: "Bhagavad Gita 18.33" },
  { text: "That happiness which seems like poison at first, because of the discipline required, is like nectar in the end.", author: "Bhagavad Gita 18.37" },
  { text: "One who performs duty free from attachment, without ego, endowed with firmness and enthusiasm, unaffected by success or failure, is a true worker.", author: "Bhagavad Gita 18.26" },
  { text: "Be fearless and pure; persevere in the pursuit of wisdom and self-discipline.", author: "Bhagavad Gita 16.1" },
  { text: "Fix your mind on your highest purpose, be devoted to steady effort, and you shall surely overcome all obstacles.", author: "Bhagavad Gita 18.58" }
];

const BUTTERFLY_PALETTES = [
  { u1: '#E59A54', u2: '#F2C57C', u3: '#5E9E82', l1: '#4D7C64', l2: '#87BFA3', l3: '#E8B06B', spot: '#F6D594' },
  { u1: '#5C89A8', u2: '#9AC6DF', u3: '#4D7C64', l1: '#3B6682', l2: '#7EB0CC', l3: '#E6C17A', spot: '#FCFDFB' },
  { u1: '#C97B84', u2: '#F0B6BE', u3: '#87BFA3', l1: '#A85D66', l2: '#E39AA3', l3: '#F2C57C', spot: '#FFF3E0' },
  { u1: '#8D7BB8', u2: '#C5B8E6', u3: '#689F82', l1: '#6D5C99', l2: '#A899D1', l3: '#E8B06B', spot: '#F6E2B3' }
];

let state = {
  theme: 'light',
  currentPage: 'welcome',
  mode: 'pomodoro',
  phase: 'focus',
  isRunning: false,
  hasActiveSession: false,
  secondsRemaining: 25 * 60,
  totalPhaseSeconds: 25 * 60,
  stopwatchSeconds: 0,
  customStudyMins: 45,
  customBreakCount: 2,
  customBreakMins: 5,
  breaksTakenInCustom: 0,
  pendingSwitchMode: null,
  activeTaskId: 't1',
  taskFilter: 'all',
  selectedStatsDay: 'Sun',
  quoteIndex: 2,
  paletteIndex: 0,
  tasks: [
    { id: 't1', title: 'Implement Binary Search Tree & Inorder Traversal', tag: 'Coding', priority: 'High', targetCycles: 3, completedCycles: 1, pinned: true, completed: false },
    { id: 't2', title: 'Read Operating Systems Chapter 4: Threads', tag: 'Study', priority: 'Medium', targetCycles: 2, completedCycles: 1, pinned: true, completed: false },
    { id: 't3', title: 'Draft Database Normalization Assignment Notes', tag: 'Assignment', priority: 'Medium', targetCycles: 2, completedCycles: 0, pinned: false, completed: false },
    { id: 't4', title: 'Review Asymptotic Complexity Cheat Sheet', tag: 'Reading', priority: 'Low', targetCycles: 1, completedCycles: 1, pinned: false, completed: true }
  ],
  weeklyMinutes: [
    { day: 'Mon', mins: 50 },
    { day: 'Tue', mins: 75 },
    { day: 'Wed', mins: 45 },
    { day: 'Thu', mins: 90 },
    { day: 'Fri', mins: 60 },
    { day: 'Sat', mins: 100 },
    { day: 'Sun', mins: 75 }
  ],
  sessions: [
    { id: 's1', day: 'Sun', task: 'Implement Binary Search Tree & Inorder Traversal', mode: 'Pomodoro', mins: 25, status: 'Verified' },
    { id: 's2', day: 'Sun', task: 'Read Operating Systems Chapter 4: Threads', mode: 'Pomodoro', mins: 25, status: 'Verified' },
    { id: 's3', day: 'Sun', task: 'Review Asymptotic Complexity Cheat Sheet', mode: 'Pomodoro', mins: 25, status: 'Verified' },
    { id: 's4', day: 'Sat', task: 'Graph Algorithms & Dijkstra Practice', mode: 'Timer', mins: 50, status: 'Verified' },
    { id: 's5', day: 'Sat', task: 'System Design Caching Notes', mode: 'Timer', mins: 50, status: 'Verified' },
    { id: 's6', day: 'Fri', task: 'Linear Algebra Eigenvalues Problem Set', mode: 'Pomodoro', mins: 60, status: 'Verified' },
    { id: 's7', day: 'Thu', task: 'Dynamic Programming Memoization Drills', mode: 'Timer', mins: 45, status: 'Verified' },
    { id: 's8', day: 'Thu', task: 'Computer Networks TCP/IP Layer Review', mode: 'Timer', mins: 45, status: 'Verified' },
    { id: 's9', day: 'Wed', task: 'SQL Indexing & Query Optimization', mode: 'Stopwatch', mins: 45, status: 'Verified' },
    { id: 's10', day: 'Tue', task: 'Compiler Design Lexical Analysis', mode: 'Pomodoro', mins: 50, status: 'Verified' },
    { id: 's11', day: 'Tue', task: 'Discrete Mathematics Set Theory', mode: 'Pomodoro', mins: 25, status: 'Verified' },
    { id: 's12', day: 'Mon', task: 'Recursion & Backtracking Fundamentals', mode: 'Pomodoro', mins: 50, status: 'Verified' }
  ]
};

let timerInterval = null;
let ambientSoundOn = false;
let currentSoundType = 'rain';

// =========================================================================
// 2. PERSISTENCE & NAVIGATION
// =========================================================================
function loadAppState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state.theme = parsed.theme || state.theme;
      state.tasks = Array.isArray(parsed.tasks) && parsed.tasks.length ? parsed.tasks : state.tasks;
      state.weeklyMinutes = Array.isArray(parsed.weeklyMinutes) ? parsed.weeklyMinutes : state.weeklyMinutes;
      state.sessions = Array.isArray(parsed.sessions) ? parsed.sessions : state.sessions;
      state.activeTaskId = parsed.activeTaskId || state.activeTaskId;
    }
  } catch (e) {}

  document.documentElement.classList.toggle('dark', state.theme === 'dark');
  updateThemeIcons();
}

function saveAppState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      theme: state.theme,
      tasks: state.tasks,
      weeklyMinutes: state.weeklyMinutes,
      sessions: state.sessions,
      activeTaskId: state.activeTaskId
    }));
  } catch (e) {}
}

function navigateTo(pageId) {
  state.currentPage = pageId;
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add('active');

  updateHeaderNavButtons(pageId);
  if (pageId === 'timer') {
    renderPinnedTaskSelector();
    updateTimerUI();
  } else if (pageId === 'tasks') {
    renderTasks();
  } else if (pageId === 'stats') {
    renderStats();
  }
}

function updateHeaderNavButtons(pageId) {
  const btn1 = document.getElementById('ctx-btn-primary');
  const lbl1 = document.getElementById('ctx-btn-primary-label');
  const btn2 = document.getElementById('ctx-btn-secondary');
  const lbl2 = document.getElementById('ctx-btn-secondary-label');

  if (pageId === 'timer') {
    lbl1.textContent = 'Task Planner';
    btn1.onclick = () => navigateTo('tasks');
    lbl2.textContent = 'Focus Stats';
    btn2.onclick = () => navigateTo('stats');
  } else if (pageId === 'tasks') {
    lbl1.textContent = 'Focus Timer';
    btn1.onclick = () => navigateTo('timer');
    lbl2.textContent = 'Focus Stats';
    btn2.onclick = () => navigateTo('stats');
  } else if (pageId === 'stats') {
    lbl1.textContent = 'Focus Timer';
    btn1.onclick = () => navigateTo('timer');
    lbl2.textContent = 'Task Planner';
    btn2.onclick = () => navigateTo('tasks');
  } else {
    lbl1.textContent = 'Task Planner';
    btn1.onclick = () => navigateTo('tasks');
    lbl2.textContent = 'Focus Stats';
    btn2.onclick = () => navigateTo('stats');
  }
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.classList.toggle('dark', state.theme === 'dark');
  updateThemeIcons();
  saveAppState();
}

function updateThemeIcons() {
  const sun = document.getElementById('theme-sun-icon');
  const moon = document.getElementById('theme-moon-icon');
  if (state.theme === 'dark') {
    sun.classList.remove('hidden');
    moon.classList.add('hidden');
  } else {
    sun.classList.add('hidden');
    moon.classList.remove('hidden');
  }
}

// =========================================================================
// 3. AMBIENT SOUNDSCAPES
// =========================================================================
function toggleAmbientSound() {
  const modal = document.getElementById('soundscape-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (!ambientSoundOn) {
    selectSoundscape(currentSoundType);
  }
}

function closeSoundscapeModal() {
  const modal = document.getElementById('soundscape-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function selectSoundscape(type) {
  currentSoundType = type;
  const types = ['rain', 'fire', 'waves', 'airplane', 'crowd'];
  types.forEach(t => {
    const audioEl = document.getElementById(`audio-${t}`);
    const badgeEl = document.getElementById(`sound-badge-${t}`);
    if (audioEl) {
      if (t === type) {
        audioEl.volume = 0.65;
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
        audioEl.currentTime = 0;
      }
    }
    if (badgeEl) badgeEl.classList.toggle('hidden', t !== type);
  });

  ambientSoundOn = true;
  updateSoundToggleUI();
}

function stopAmbientSound() {
  const types = ['rain', 'fire', 'waves', 'airplane', 'crowd'];
  types.forEach(t => {
    const audioEl = document.getElementById(`audio-${t}`);
    const badgeEl = document.getElementById(`sound-badge-${t}`);
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    if (badgeEl) badgeEl.classList.add('hidden');
  });
  ambientSoundOn = false;
  updateSoundToggleUI();
  closeSoundscapeModal();
}

function updateSoundToggleUI() {
  const iconOff = document.getElementById('sound-icon-off');
  const iconOn = document.getElementById('sound-icon-on');
  const label = document.getElementById('sound-label');
  const names = { rain: 'Rain', fire: 'Fireplace', waves: 'Waves', airplane: 'Cabin', crowd: 'Cafe' };

  if (ambientSoundOn) {
    iconOff.classList.add('hidden');
    iconOn.classList.remove('hidden');
    label.textContent = names[currentSoundType] || 'Ambience';
  } else {
    iconOff.classList.remove('hidden');
    iconOn.classList.add('hidden');
    label.textContent = 'Ambience';
  }
}

// =========================================================================
// 4. BHAGAVAD GITA QUOTES
// =========================================================================
function renderMotivationalQuote() {
  const q = GITA_QUOTES[state.quoteIndex % GITA_QUOTES.length];
  document.getElementById('timer-quote-text').innerHTML = `&ldquo;${q.text}&rdquo;`;
  document.getElementById('timer-quote-author').innerHTML = `&mdash; ${q.author} &bull; tap for another`;
}

function nextMotivationalQuote() {
  state.quoteIndex = (state.quoteIndex + 1 + Math.floor(Math.random() * 4)) % GITA_QUOTES.length;
  renderMotivationalQuote();
}

// =========================================================================
// 5. TIMER ENGINE & BUTTERFLY METAMORPHOSIS
// =========================================================================
function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function applyButterflyPalette(idx) {
  const p = BUTTERFLY_PALETTES[idx % BUTTERFLY_PALETTES.length];
  document.getElementById('wing-upper-stop-1').setAttribute('stop-color', p.u1);
  document.getElementById('wing-upper-stop-2').setAttribute('stop-color', p.u2);
  document.getElementById('wing-upper-stop-3').setAttribute('stop-color', p.u3);
  document.getElementById('wing-lower-stop-1').setAttribute('stop-color', p.l1);
  document.getElementById('wing-lower-stop-2').setAttribute('stop-color', p.l2);
  document.getElementById('wing-lower-stop-3').setAttribute('stop-color', p.l3);
  document.getElementById('wing-spot-left').setAttribute('fill', p.spot);
  document.getElementById('wing-spot-right').setAttribute('fill', p.spot);
}

function requestModeSwitch(newMode) {
  if (state.mode === newMode) return;
  if (state.isRunning || state.hasActiveSession) {
    state.pendingSwitchMode = newMode;
    const names = { pomodoro: 'Pomodoro', stopwatch: 'Stopwatch', timer: 'Timer' };
    document.getElementById('modal-switch-title').textContent = `Switch to ${names[newMode]}?`;
    document.getElementById('mode-switch-modal').classList.remove('hidden');
    document.getElementById('mode-switch-modal').classList.add('flex');
  } else {
    applyModeSwitch(newMode);
  }
}

function cancelModeSwitch() {
  state.pendingSwitchMode = null;
  document.getElementById('mode-switch-modal').classList.add('hidden');
  document.getElementById('mode-switch-modal').classList.remove('flex');
}

function confirmModeSwitch() {
  const target = state.pendingSwitchMode;
  cancelModeSwitch();
  if (target) applyModeSwitch(target);
}

function applyModeSwitch(newMode) {
  clearInterval(timerInterval);
  state.isRunning = false;
  state.hasActiveSession = false;
  state.mode = newMode;
  state.phase = 'focus';
  state.breaksTakenInCustom = 0;

  const customPanel = document.getElementById('custom-timer-panel');
  if (newMode === 'pomodoro') {
    customPanel.classList.add('hidden');
    state.totalPhaseSeconds = 25 * 60;
    state.secondsRemaining = 25 * 60;
  } else if (newMode === 'stopwatch') {
    customPanel.classList.add('hidden');
    state.stopwatchSeconds = 0;
    state.totalPhaseSeconds = 60 * 60;
  } else {
    customPanel.classList.remove('hidden');
    applyCustomTimerConfig();
  }
  updateTimerUI();
}

function applyCustomTimerConfig() {
  const study = Math.max(1, Math.min(240, parseInt(document.getElementById('custom-study-mins').value, 10) || 45));
  const breaks = Math.max(0, Math.min(10, parseInt(document.getElementById('custom-break-count').value, 10) || 0));
  const breakMin = Math.max(1, Math.min(60, parseInt(document.getElementById('custom-break-mins').value, 10) || 5));

  state.customStudyMins = study;
  state.customBreakCount = breaks;
  state.customBreakMins = breakMin;

  if (!state.hasActiveSession && state.mode === 'timer') {
    state.totalPhaseSeconds = study * 60;
    state.secondsRemaining = study * 60;
    updateTimerUI();
  }
}

function toggleTimer() {
  if (state.isRunning) {
    clearInterval(timerInterval);
    state.isRunning = false;
    updateTimerUI();
    return;
  }

  if (!state.hasActiveSession) {
    state.hasActiveSession = true;
    nextMotivationalQuote();
  }

  state.isRunning = true;
  updateTimerUI();

  timerInterval = setInterval(() => {
    if (state.mode === 'stopwatch') {
      state.stopwatchSeconds += 1;
      updateTimerUI();
    } else {
      if (state.secondsRemaining > 0) {
        state.secondsRemaining -= 1;
        updateTimerUI();
      } else {
        handlePhaseComplete();
      }
    }
  }, 1000);
}

function toggleBreakPhase() {
  clearInterval(timerInterval);
  state.isRunning = false;

  if (state.phase === 'focus') {
    state.phase = 'break';
    state.hasActiveSession = true;
    const breakLen = state.mode === 'timer' ? state.customBreakMins : 5;
    state.totalPhaseSeconds = breakLen * 60;
    state.secondsRemaining = breakLen * 60;
    showToast(`Break started (${breakLen}m rest).`);
  } else {
    state.phase = 'focus';
    const focusLen = state.mode === 'timer' ? state.customStudyMins : 25;
    state.totalPhaseSeconds = focusLen * 60;
    state.secondsRemaining = focusLen * 60;
    showToast('Back to focus sanctuary.');
  }
  updateTimerUI();
}

function resetTimer() {
  clearInterval(timerInterval);
  if (state.mode === 'stopwatch' && state.stopwatchSeconds >= 60 && state.phase === 'focus') {
    const loggedMins = Math.floor(state.stopwatchSeconds / 60);
    recordVerifiedSession(loggedMins, 'Stopwatch');
    showToast(`Logged ${loggedMins}m verified Stopwatch focus!`);
  }

  state.isRunning = false;
  state.hasActiveSession = false;
  state.phase = 'focus';
  state.stopwatchSeconds = 0;

  if (state.mode === 'pomodoro') {
    state.totalPhaseSeconds = 25 * 60;
    state.secondsRemaining = 25 * 60;
  } else if (state.mode === 'timer') {
    state.totalPhaseSeconds = state.customStudyMins * 60;
    state.secondsRemaining = state.customStudyMins * 60;
  }
  updateTimerUI();
}

function handlePhaseComplete() {
  clearInterval(timerInterval);
  state.isRunning = false;

  if (state.phase === 'focus') {
    const completedMins = Math.round(state.totalPhaseSeconds / 60);
    const modeName = state.mode === 'pomodoro' ? 'Pomodoro' : 'Timer';
    recordVerifiedSession(completedMins, modeName);

    state.paletteIndex += 1;
    applyButterflyPalette(state.paletteIndex);
    nextMotivationalQuote();
    showToast(`Butterfly emerged! +${completedMins}m verified focus.`);

    state.phase = 'break';
    const breakMins = state.mode === 'timer' ? state.customBreakMins : 5;
    state.totalPhaseSeconds = breakMins * 60;
    state.secondsRemaining = breakMins * 60;
  } else {
    state.phase = 'focus';
    state.hasActiveSession = false;
    const focusMins = state.mode === 'timer' ? state.customStudyMins : 25;
    state.totalPhaseSeconds = focusMins * 60;
    state.secondsRemaining = focusMins * 60;
    showToast('Break complete! Ready for your next focus cycle.');
  }
  updateTimerUI();
}

function recordVerifiedSession(mins, modeName) {
  const task = state.tasks.find(t => t.id === state.activeTaskId);
  const taskTitle = task ? task.title : 'Deep Focus Session';

  if (task) {
    task.completedCycles = Math.min(task.targetCycles, (task.completedCycles || 0) + 1);
    if (task.completedCycles >= task.targetCycles) {
      task.completed = true;
    }
  }

  const sunObj = state.weeklyMinutes.find(w => w.day === 'Sun');
  if (sunObj) sunObj.mins += mins;

  state.sessions.unshift({
    id: 's_' + Date.now(),
    day: 'Sun',
    task: taskTitle,
    mode: modeName,
    mins: mins,
    status: 'Verified'
  });

  saveAppState();
  renderPinnedTaskSelector();
}

function updateTimerUI() {
  ['pomodoro', 'stopwatch', 'timer'].forEach(m => {
    const btn = document.getElementById(`mode-${m}`);
    if (state.mode === m) {
      btn.style.backgroundColor = 'var(--bg-card)';
      btn.style.color = 'var(--text-primary)';
      btn.classList.add('shadow-sm');
    } else {
      btn.style.backgroundColor = 'transparent';
      btn.style.color = 'var(--text-secondary)';
      btn.classList.remove('shadow-sm');
    }
  });

  const currentSec = state.mode === 'stopwatch' ? state.stopwatchSeconds : state.secondsRemaining;
  const clockStr = formatClock(currentSec);
  document.getElementById('idle-timer-display').textContent = clockStr;
  document.getElementById('active-timer-display').textContent = clockStr;

  const hintEl = document.getElementById('idle-mode-hint');
  if (state.mode === 'pomodoro') {
    hintEl.innerHTML = '25m Focus &bull; 5m Rest';
  } else if (state.mode === 'stopwatch') {
    hintEl.innerHTML = 'Open-ended Deep Flow';
  } else {
    hintEl.innerHTML = `${state.customStudyMins}m Focus &bull; ${state.customBreakCount}x ${state.customBreakMins}m Break`;
  }

  const startBtn = document.getElementById('start-pause-btn');
  startBtn.textContent = state.isRunning ? 'Pause' : (state.hasActiveSession ? 'Resume' : 'Start');

  const breakBtn = document.getElementById('mid-break-btn');
  breakBtn.textContent = state.phase === 'break' ? 'End Break' : 'Start Break';

  const idleOverlay = document.getElementById('idle-clock-inside');
  const activeClock = document.getElementById('active-clock-above');
  const scene = document.getElementById('sanctuary-scene');

  if (state.hasActiveSession) {
    idleOverlay.classList.add('opacity-0', 'pointer-events-none');
    activeClock.classList.remove('hidden');
    scene.classList.remove('opacity-0');
  } else {
    idleOverlay.classList.remove('opacity-0', 'pointer-events-none');
    activeClock.classList.add('hidden');
    scene.classList.add('opacity-0');
  }

  let progress = 0;
  if (state.mode === 'stopwatch') {
    progress = Math.min(1, (state.stopwatchSeconds % 1500) / 1500);
  } else {
    progress = state.totalPhaseSeconds > 0
      ? Math.max(0, Math.min(1, 1 - (state.secondsRemaining / state.totalPhaseSeconds)))
      : 0;
  }

  const ringEl = document.getElementById('timer-pebble-path');
  ringEl.style.strokeDashoffset = PEBBLE_CIRCUMFERENCE * (1 - progress);
  ringEl.style.stroke = state.phase === 'break' ? 'var(--accent-break)' : 'var(--accent-primary)';

  updateMetamorphosisVisuals(progress);
}

function updateMetamorphosisVisuals(progress) {
  const cat = document.getElementById('stage-caterpillar');
  const silk = document.getElementById('stage-silk-weave');
  const chrys = document.getElementById('stage-chrysalis');
  const bfly = document.getElementById('stage-butterfly');
  const caption = document.getElementById('active-stage-caption');
  const flightWrap = document.getElementById('butterfly-flight-wrapper');
  const wingL = document.getElementById('butterfly-wing-left');
  const wingR = document.getElementById('butterfly-wing-right');

  document.getElementById('leaf-bite-1').style.opacity = progress > 0.12 ? '1' : '0';
  document.getElementById('leaf-bite-2').style.opacity = progress > 0.25 ? '1' : '0';
  document.getElementById('leaf-bite-3').style.opacity = progress > 0.38 ? '1' : '0';

  if (state.phase === 'break') {
    cat.style.opacity = '0';
    silk.style.opacity = '0';
    chrys.style.opacity = '0';
    bfly.style.opacity = '1';
    bfly.style.transform = 'scale(1)';
    flightWrap.classList.add('butterfly-soaring');
    wingL.className.baseVal = 'wing-flying-left';
    wingR.className.baseVal = 'wing-flying-right';
    caption.textContent = 'Butterfly soaring freely during your rest...';
    caption.style.color = 'var(--accent-break)';
    return;
  }

  caption.style.color = 'var(--accent-primary)';
  flightWrap.classList.remove('butterfly-soaring');
  wingL.className.baseVal = 'wing-perched-left';
  wingR.className.baseVal = 'wing-perched-right';

  if (progress < 0.45) {
    cat.style.opacity = '1';
    silk.style.opacity = '0';
    chrys.style.opacity = '0';
    bfly.style.opacity = '0';
    caption.textContent = 'Caterpillar nibbling fresh leaves...';
  } else if (progress < 0.58) {
    cat.style.opacity = '0.45';
    silk.style.opacity = '1';
    chrys.style.opacity = '0.35';
    chrys.style.transform = 'scale(0.85)';
    bfly.style.opacity = '0';
    caption.textContent = 'Weaving a delicate silk cocoon...';
  } else if (progress < 0.88) {
    cat.style.opacity = '0';
    silk.style.opacity = '0';
    chrys.style.opacity = '1';
    chrys.style.transform = 'scale(1)';
    bfly.style.opacity = '0';
    caption.textContent = 'Resting inside a golden-jade chrysalis...';
  } else {
    cat.style.opacity = '0';
    silk.style.opacity = '0';
    chrys.style.opacity = '0';
    bfly.style.opacity = '1';
    bfly.style.transform = 'scale(1)';
    caption.textContent = 'Wings drying & ready for flight...';
  }
}

// =========================================================================
// 6. TASK PLANNER
// =========================================================================
function renderPinnedTaskSelector() {
  const select = document.getElementById('pinned-task-select');
  if (!select) return;

  const available = state.tasks.filter(t => !t.completed);
  const listToUse = available.length ? available : state.tasks;

  select.innerHTML = listToUse.map(t => `
    <option value="${t.id}" ${t.id === state.activeTaskId ? 'selected' : ''}>
      ${t.title} (${t.tag})
    </option>
  `).join('');

  if (!listToUse.some(t => t.id === state.activeTaskId) && listToUse.length) {
    state.activeTaskId = listToUse[0].id;
  }
}

function selectPinnedTask(taskId) {
  state.activeTaskId = taskId;
  saveAppState();
  const task = state.tasks.find(t => t.id === taskId);
  if (task) showToast(`Focusing on: ${task.title}`);
}

function addNewTask(e) {
  e.preventDefault();
  const input = document.getElementById('new-task-title');
  const title = input.value.trim();
  if (!title) return;

  const tag = document.getElementById('new-task-tag').value;
  const priority = document.getElementById('new-task-priority').value;
  const targetCycles = parseInt(document.getElementById('new-task-cycles').value, 10) || 2;
  const pinnedCount = state.tasks.filter(t => t.pinned && !t.completed).length;

  const newTask = {
    id: 't_' + Date.now(),
    title,
    tag,
    priority,
    targetCycles,
    completedCycles: 0,
    pinned: pinnedCount < 3,
    completed: false
  };

  state.tasks.unshift(newTask);
  if (!state.activeTaskId) state.activeTaskId = newTask.id;
  input.value = '';
  saveAppState();
  renderTasks();
  renderPinnedTaskSelector();
  showToast('Added to your Task Planner!');
}

function toggleTaskComplete(id) {
  const task = state.tasks.find(t => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  saveAppState();
  renderTasks();
  renderPinnedTaskSelector();
}

function toggleTaskPin(id) {
  const task = state.tasks.find(t => t.id === id);
  if (!task) return;

  if (!task.pinned) {
    const currentPinned = state.tasks.filter(t => t.pinned && !t.completed).length;
    if (currentPinned >= 3) {
      showToast('You can pin up to 3 Top Intentions at once.');
      return;
    }
  }
  task.pinned = !task.pinned;
  saveAppState();
  renderTasks();
}

function focusOnTask(id) {
  state.activeTaskId = id;
  saveAppState();
  navigateTo('timer');
  const task = state.tasks.find(t => t.id === id);
  if (task) showToast(`Active intention: ${task.title}`);
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveAppState();
  renderTasks();
  renderPinnedTaskSelector();
}

function setTaskFilter(filter) {
  state.taskFilter = filter;
  ['all', 'pending', 'completed'].forEach(f => {
    const btn = document.getElementById(`filter-${f}`);
    if (f === filter) {
      btn.style.backgroundColor = 'var(--accent-soft)';
      btn.style.color = 'var(--accent-primary)';
    } else {
      btn.style.backgroundColor = 'transparent';
      btn.style.color = 'var(--text-secondary)';
    }
  });
  renderTasks();
}

function buildTaskCardHTML(t) {
  const cyclesHTML = Array.from({ length: t.targetCycles }, (_, i) =>
    i < (t.completedCycles || 0) ? '<span>🦋</span>' : '<span class="opacity-40">○</span>'
  ).join(' ');

  return `
    <div class="surface-card rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all ${t.completed ? 'opacity-65' : ''}">
      <div class="flex items-start gap-3 min-w-0">
        <button onclick="toggleTaskComplete('${t.id}')"
                class="mt-0.5 w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-colors"
                style="border-color: ${t.completed ? 'var(--accent-primary)' : 'var(--border-color)'}; background-color: ${t.completed ? 'var(--accent-primary)' : 'transparent'}; color: white;">
          ${t.completed ? '✓' : ''}
        </button>
        <div class="min-w-0">
          <div class="text-xs sm:text-sm font-medium truncate ${t.completed ? 'line-through' : ''}">${t.title}</div>
          <div class="flex flex-wrap items-center gap-2 mt-1 text-[11px]" style="color: var(--text-secondary);">
            <span class="px-2 py-0.5 rounded-md font-medium" style="background-color: var(--bg-subtle);">${t.tag}</span>
            <span>&bull; ${t.priority}</span>
            <span class="mono-num">&bull; ${cyclesHTML} (${t.completedCycles || 0}/${t.targetCycles})</span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-1.5 shrink-0">
        <button onclick="toggleTaskPin('${t.id}')" title="${t.pinned ? 'Unpin from Top 3' : 'Pin to Top 3'}"
                class="p-1.5 rounded-xl border text-xs transition-all"
                style="border-color: var(--border-color); color: ${t.pinned ? 'var(--accent-break)' : 'var(--text-secondary)'};">
          ${t.pinned ? '★' : '☆'}
        </button>
        ${!t.completed ? `
          <button onclick="focusOnTask('${t.id}')"
                  class="px-2.5 py-1.5 rounded-xl text-[11px] font-medium text-white transition-all hover:opacity-90"
                  style="background-color: var(--accent-primary);">
            Focus
          </button>
        ` : ''}
        <button onclick="deleteTask('${t.id}')" title="Delete task"
                class="p-1.5 rounded-xl text-xs hover:opacity-75" style="color: var(--text-secondary);">
          ✕
        </button>
      </div>
    </div>
  `;
}

function renderTasks() {
  const total = state.tasks.length;
  const done = state.tasks.filter(t => t.completed).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  document.getElementById('task-progress-text').textContent = `${done} / ${total}`;
  document.getElementById('task-progress-bar').style.width = `${pct}%`;

  const pinnedTasks = state.tasks.filter(t => t.pinned && !t.completed).slice(0, 3);
  document.getElementById('top-intentions-count').textContent = `${pinnedTasks.length} / 3 pinned`;

  const topContainer = document.getElementById('top-intentions-list');
  topContainer.innerHTML = pinnedTasks.length
    ? pinnedTasks.map(buildTaskCardHTML).join('')
    : `<div class="subtle-box rounded-2xl p-4 text-center text-xs" style="color: var(--text-secondary);">Star up to 3 tasks below to keep today's priorities calm and focused.</div>`;

  const filtered = state.tasks.filter(t => {
    if (state.taskFilter === 'pending') return !t.completed;
    if (state.taskFilter === 'completed') return t.completed;
    return true;
  });

  const listContainer = document.getElementById('tasks-list');
  listContainer.innerHTML = filtered.length
    ? filtered.map(buildTaskCardHTML).join('')
    : `<div class="subtle-box rounded-2xl p-5 text-center text-xs" style="color: var(--text-secondary);">No tasks in this view yet.</div>`;
}

// =========================================================================
// 7. FOCUS STATS & WEEKLY CHART
// =========================================================================
function selectStatsDay(day) {
  state.selectedStatsDay = day;
  renderStats();
}

function clearHistory() {
  state.sessions = [];
  saveAppState();
  renderStats();
  showToast('Session log cleared.');
}

function renderStats() {
  const selectedDay = state.selectedStatsDay;
  const fullDayNames = {
    Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday',
    Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday'
  };

  const filteredSessions = selectedDay
    ? state.sessions.filter(s => s.day === selectedDay)
    : state.sessions;

  const dayEntry = selectedDay
    ? state.weeklyMinutes.find(w => w.day === selectedDay)
    : null;

  const totalMins = selectedDay
    ? (dayEntry ? dayEntry.mins : 0)
    : state.weeklyMinutes.reduce((acc, w) => acc + w.mins, 0);

  const butterflyCount = filteredSessions.length || Math.floor(totalMins / 25);

  document.getElementById('stat-minutes-label').textContent = selectedDay
    ? `Verified Focus • ${selectedDay}`
    : 'Verified Focus • All Week';
  document.getElementById('stat-minutes-today').textContent = `${totalMins} mins`;

  document.getElementById('stat-sessions-label').textContent = selectedDay
    ? `Butterflies Released • ${selectedDay}`
    : 'Butterflies Released • All Week';
  document.getElementById('stat-sessions-count').textContent = butterflyCount;
  document.getElementById('stat-sessions-sub').textContent = selectedDay
    ? `Full metamorphoses on ${selectedDay}`
    : 'Total metamorphoses this week';

  const targetMins = selectedDay ? DAILY_GOAL_MINS : DAILY_GOAL_MINS * 7;
  const pct = Math.min(100, Math.round((totalMins / targetMins) * 100));
  const leftPct = Math.max(0, 100 - pct);
  const circleCircumference = 402.12;

  document.getElementById('goal-ring-title').textContent = selectedDay
    ? `Daily Goal • ${selectedDay}`
    : 'Weekly Goal';
  document.getElementById('goal-ring-badge').textContent = `${pct}%`;
  document.getElementById('goal-ring-focused').textContent = `${totalMins}m`;
  document.getElementById('goal-ring-target').textContent = `of ${targetMins}m goal`;
  document.getElementById('stats-goal-circle').style.strokeDashoffset =
    circleCircumference * (1 - pct / 100);

  const dayFull = selectedDay ? fullDayNames[selectedDay] : "this week";
  document.getElementById('goal-ring-caption').textContent = leftPct === 0
    ? `Goal reached for ${dayFull}! Wonderful steady rhythm.`
    : `${leftPct}% of focus timer is left to reach ${dayFull}'s goal.`;

  const chartEl = document.getElementById('weekly-chart');
  chartEl.innerHTML = state.weeklyMinutes.map(item => {
    const barPct = Math.min(100, Math.round((item.mins / DAILY_GOAL_MINS) * 100));
    const isSelected = selectedDay === item.day;
    return `
      <button onclick="selectStatsDay('${item.day}')" class="flex flex-col items-center h-full justify-end group focus:outline-none">
        <span class="mono-num text-[10px] mb-1.5 transition-opacity ${isSelected ? 'font-semibold opacity-100' : 'opacity-70 group-hover:opacity-100'}"
              style="color: ${isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)'};">
          ${item.mins}m
        </span>
        <div class="w-full max-w-[34px] h-24 rounded-xl flex items-end overflow-hidden p-0.5 transition-all"
             style="background-color: var(--bg-subtle); border: 1.5px solid ${isSelected ? 'var(--accent-primary)' : 'transparent'};">
          <div class="w-full rounded-lg transition-all duration-500"
               style="height: ${Math.max(8, barPct)}%; background-color: ${isSelected ? 'var(--accent-primary)' : 'color-mix(in srgb, var(--accent-primary) 55%, transparent)'};">
          </div>
        </div>
        <span class="text-[11px] mt-1.5 font-medium"
              style="color: ${isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)'};">
          ${item.day}
        </span>
      </button>
    `;
  }).join('');

  document.getElementById('session-log-heading').textContent = selectedDay
    ? `Verified Session Log • ${selectedDay}`
    : 'Verified Session Log • All Days';

  const showAllBtn = document.getElementById('show-all-days-btn');
  if (selectedDay) {
    showAllBtn.classList.remove('hidden');
  } else {
    showAllBtn.classList.add('hidden');
  }

  const tbody = document.getElementById('session-log-body');
  tbody.innerHTML = filteredSessions.length
    ? filteredSessions.map(s => `
        <tr>
          <td class="py-3 px-5 font-medium">${s.task}</td>
          <td class="py-3 px-4 text-xs" style="color: var(--text-secondary);">${s.mode} (${s.day})</td>
          <td class="py-3 px-4 mono-num text-xs">${s.mins} mins</td>
          <td class="py-3 px-5 text-right">
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                  style="background-color: var(--accent-soft); color: var(--accent-primary);">
              ✓ ${s.status}
            </span>
          </td>
        </tr>
      `).join('')
    : `<tr><td colspan="4" class="py-6 px-5 text-center text-xs" style="color: var(--text-secondary);">No verified sessions logged for this day yet.</td></tr>`;
}

// =========================================================================
// 8. TOAST NOTIFICATIONS & BOOTSTRAP
// =========================================================================
let toastTimeout = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-message').textContent = msg;
  toast.classList.remove('opacity-0', 'translate-y-3');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-3');
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  loadAppState();
  applyButterflyPalette(state.paletteIndex);
  renderMotivationalQuote();
  renderPinnedTaskSelector();
  renderTasks();
  renderStats();
  updateTimerUI();
});
