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

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TODAY_DAY = DAYS_OF_WEEK[new Date().getDay()];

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
  activeTaskId: '',
  taskFilter: 'all',
  selectedStatsDay: TODAY_DAY,
  quoteIndex: 2,
  paletteIndex: 0,
  tasks: [],
  weeklyMinutes: [
    { day: 'Mon', mins: 0 },
    { day: 'Tue', mins: 0 },
    { day: 'Wed', mins: 0 },
    { day: 'Thu', mins: 0 },
    { day: 'Fri', mins: 0 },
    { day: 'Sat', mins: 0 },
    { day: 'Sun', mins: 0 }
  ],
  sessions: []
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
      if (Array.isArray(parsed.tasks)) state.tasks = parsed.tasks;
      if (Array.isArray(parsed.weeklyMinutes)) state.weeklyMinutes = parsed.weeklyMinutes;
      if (Array.isArray(parsed.sessions)) state.sessions = parsed.sessions;
      state.activeTaskId = parsed.activeTaskId || '';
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
  const target = document.get
