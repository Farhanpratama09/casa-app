/**
 * CASA — Dynamic Rabbit Island for Windows · 1:1 Native Island Parity Showcase
 * Zero external dependencies, CSP-strict (no eval, no inline HTML injection, URL allowlists).
 */

(() => {
  'use strict';

  const REPO_OWNER = 'Farhanpratama09';
  const REPO_NAME = 'casa-app';
  const RELEASES_API_URL = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases`;

  // Supabase public review backend (isi `SUPABASE_PUBLISHABLE_KEY` dengan kunci `sb_publishable_...` dari Dashboard)
  const SUPABASE_URL = 'https://ivlyujaafwqziogajjtk.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable__TDUvXJeCptks3hvpETwNw_h64fdeOd';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SMALL_RING_C = 31.42; // 2 * PI * 5
  const BIG_RING_C = 188.5; // 2 * PI * 30

  const QUEUE_TRACKS = [
    {
      id: 'trk-midnight',
      title: 'Midnight Coding',
      artist: 'Lo-Fi Bunny · SMTC',
      duration: '3:12',
      elapsed: '0:42',
      progressPct: 34,
      lyrics: [
        'Silence hums across an OLED screen',
        'Two monochrome eyes watch the top bezel',
        'Keystrokes fall in steady midnight rain',
        'Zero clutter across every open window',
        'Stay inside the flow until dawn breaks',
      ],
    },
    {
      id: 'trk-obsidian',
      title: 'Obsidian Horizon',
      artist: 'CASA Synth · LRCLIB',
      duration: '2:48',
      elapsed: '1:05',
      progressPct: 48,
      lyrics: [
        '4px Smart-Tuck rests along the top edge',
        'Wait for the cue when the movie ends',
        'Smooth morph back to the digital clock',
        'Quiet telemetry ticking in pure black',
      ],
    },
    {
      id: 'trk-rabbit-island',
      title: 'Rabbit Island Waltz',
      artist: 'Asa & Sasha · Studio',
      duration: '3:27',
      elapsed: '0:54',
      progressPct: 28,
      lyrics: [
        'Tiny heart beside a calm tilted cross',
        'Press Alt + Space to widen the workspace',
        'Every lyric synced inside the narrow pill',
        'Clean focus ring counting down to rest',
      ],
    },
    {
      id: 'trk-crimson',
      title: 'Velvet Monochrome',
      artist: 'Crimson · Instrumental',
      duration: '2:55',
      elapsed: '1:18',
      progressPct: 52,
      lyrics: [
        'No stray pixels, only sharp hairlines',
        'Carry files right into the top Drop Zone',
        'Copy back to desktop in a single click',
        'Crafted cleanly for Windows 11 OLED',
      ],
    },
  ];

  const SAMPLE_PLAYLISTS = [
    { id: 'pl-focus', name: 'Focus Lo-Fi', count: '4 tracks', startIdx: 0 },
    { id: 'pl-night', name: 'Late Night Code', count: '3 tracks', startIdx: 1 },
    { id: 'pl-bunny', name: 'Rabbit Island', count: '3 tracks', startIdx: 2 },
  ];

  const INITIAL_TODOS = [
    { id: 'td-1', text: 'Audit border hairline OLED', done: true },
    { id: 'td-2', text: 'Verifikasi OTA signed key', done: false },
    { id: 'td-3', text: 'Rilis build Windows x64', done: false },
  ];

  const SAMPLE_FILES = [
    { id: 'file-brief', kind: 'file', name: 'brief-casa.pdf', ext: 'PDF', meta: 'PDF · 420 KB' },
    {
      id: 'link-release',
      kind: 'link',
      name: 'CASA Releases · GitHub',
      domain: 'github.com',
      url: 'https://github.com/Farhanpratama09/casa-app/releases',
      ext: 'LINK',
      meta: 'github.com · HTTPS',
    },
    {
      id: 'text-snippet',
      kind: 'text',
      name: 'Ephemeral transit note',
      snippet: 'Checklist v2.5.0: Drag-In Folder, Kalender, Smart Audio & Connect HP.',
      ext: 'TXT',
      meta: 'TXT · 54 chars',
    },
    {
      id: 'folder-hp-batch',
      kind: 'folder',
      hpOnly: true,
      name: 'Batch-HP (12 foto)',
      ext: 'DIR',
      meta: '12/12 file · 38.4 MB',
    },
  ];

  // 5 interactive prayer schedule phases for the Web Showcase (simulated clock — independent of visitor browser time)
  const DEMO_PRAYERS = [
    {
      key: 'subuh',
      label: 'Subuh',
      upper: 'SUBUH',
      time: '04:28',
      minutes: 4 * 60 + 28,
      previewMinutes: 5 * 60 + 15,
      previewTimeLabel: '05:15',
      anchor: { x: 53.2, y: 40 },
    },
    {
      key: 'dzuhur',
      label: 'Dzuhur',
      upper: 'DZUHUR',
      time: '11:55',
      minutes: 11 * 60 + 55,
      previewMinutes: 12 * 60 + 15,
      previewTimeLabel: '12:15',
      anchor: { x: 159.6, y: 11 },
    },
    {
      key: 'ashar',
      label: 'Ashar',
      upper: 'ASHAR',
      time: '15:14',
      minutes: 15 * 60 + 14,
      previewMinutes: 15 * 60 + 30,
      previewTimeLabel: '15:30',
      anchor: { x: 266.0, y: 21 },
    },
    {
      key: 'maghrib',
      label: 'Maghrib',
      upper: 'MAGHRIB',
      time: '17:30',
      minutes: 17 * 60 + 30,
      previewMinutes: 17 * 60 + 40,
      previewTimeLabel: '17:40',
      anchor: { x: 372.4, y: 40 },
    },
    {
      key: 'isya',
      label: 'Isya',
      upper: 'ISYA',
      time: '18:52',
      minutes: 18 * 60 + 52,
      previewMinutes: 19 * 60 + 20,
      previewTimeLabel: '19:20',
      anchor: { x: 478.8, y: 50 },
    },
  ];

  const CURVE_CONTROL_POINTS = [
    { x: 10, y: 48 },
    ...DEMO_PRAYERS.map((p) => p.anchor),
    { x: 522, y: 53 },
  ];

  const state = {
    mode: 'resting', // 'resting' | 'lyrics' | 'todo' | 'hud' | 'dropzone' | 'ibadah'
    expandedTab: 'control', // 'music' | 'todo' | 'control' | 'dropzone' | 'ibadah' | 'calc'
    capsuleState: 'idle', // 'idle' | 'expanded'
    isRestingSleep: false,
    expression: 'idle', // 'idle' | 'music' | 'focus' | 'dual_active' | 'prayer'
    ibadahEnabled: false,
    calcEnabled: true,
    calendarEnabled: true,
    hiddenNavModules: {},
    ccModPage: 0,
    calcSubMode: 'calc', // 'calc' | 'convert'
    convCategory: 'currency',
    calViewYear: new Date().getFullYear(),
    calViewMonth: new Date().getMonth(),
    calSelectedDateISO: '',
    calReminders: [],
    reminderH15Active: false,
    reminderH15Minutes: 5,
    reminderH15Title: 'Standup Tim',
    reminderT0Active: false,
    reminderAlertTitle: 'Standup Tim',
    reminderAlertTime: '09:00',
    wifiDrawerOpen: false,
    wifiPortalActive: false,
    wifiConnectedSsid: 'Studio_5G',
    ibadahPreviewKey: 'dzuhur', // 'subuh' | 'dzuhur' | 'ashar' | 'maghrib' | 'isya'
    prayerAlertActive: false,
    prayerCountdownSeconds: (15 * 60 + 14 - (12 * 60 + 15)) * 60,
    idleLyricMinimized: false,
    musicSubTab: 'player', // 'player' | 'playlists'
    repeatMode: 'off', // 'off' | 'all' | 'one'
    isLyricsOpen: true,
    isQueuePopoutOpen: false,
    activePlaylistId: 'pl-focus',
    musicPlaying: true,
    trackIndex: 0,
    lyricIndex: 0,
    todos: INITIAL_TODOS.map((t) => ({ ...t })),
    focusTimerRunning: true,
    focusTotalMinutes: 25,
    focusSeconds: 18 * 60 + 45,
    dualIdleActive: false,
    volume: 68,
    brightness: 85,
    audioOutputLabel: 'Speakers',
    hudKind: '', // '' | 'volume' | 'brightness' | 'bluetooth' | 'wired'
    hudLabel: '',
    hudDetail: '',
    hudTimerId: null,
    droppedIds: [],
    lastReturnedDropId: null,
    dropzoneUndoTimerId: null,
    dropEyePopUntil: 0,
    connectHpOpen: false,
    connectHpIface: 'wifi',
    connectHpConnected: false,
    introTimers: [],
    lyricIntervalId: null,
    clockIntervalId: null,
    focusTickId: null,
    pointerDrag: null,
    programmaticScrollUntil: 0,
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    monitor: $('virtual-monitor'),
    monitorScreen: $('monitor-screen'),
    monitorDesktop: $('monitor-desktop'),
    introOverlay: $('intro-overlay'),
    headerNavLinks: Array.from(document.querySelectorAll('.header-nav a[data-route]')),
    capsule: $('vm-notch-capsule'),
    perimeterSvg: $('vm-perimeter-svg'),
    perimeterPath: $('vm-perimeter-path'),

    idleLayer: $('vm-idle-layer'),
    restingPill: $('casa-resting-pill'),
    restingLeftEye: $('vm-resting-left-eye'),
    hudPill: $('casa-hud-pill'),
    hudIcon: $('casa-hud-icon'),
    hudLabel: $('casa-hud-label'),
    hudBarWrap: $('casa-hud-bar-wrap'),
    hudBarFill: $('casa-hud-bar-fill'),
    hudDetail: $('casa-hud-detail'),
    prayerPill: $('casa-prayer-pill'),
    prayerEyes: $('vm-prayer-eyes'),
    prayerAlertTitle: $('vm-prayer-alert-title'),
    prayerAlertTime: $('vm-prayer-alert-time'),
    prayerStopBtn: $('vm-prayer-stop-btn'),
    reminderSatPill: $('vm-reminder-satellite-pill'),
    reminderSatMins: $('vm-reminder-sat-mins'),
    reminderSatTitle: $('vm-reminder-sat-title'),
    reminderPill: $('casa-reminder-pill'),
    reminderEyes: $('vm-reminder-eyes'),
    reminderAlertTitle: $('vm-reminder-alert-title'),
    reminderAlertTime: $('vm-reminder-alert-time'),
    reminderSnoozeBtn: $('vm-reminder-snooze-btn'),
    reminderDismissBtn: $('vm-reminder-dismiss-btn'),
    activePill: $('casa-active-pill'),
    eyes: $('vm-notch-eyes'),
    standbySegment: $('casa-standby-segment'),
    title: $('vm-notch-title'),
    date: $('vm-notch-date'),
    musicSegment: $('casa-music-segment'),
    pillTrackWrap: $('vm-pill-track-wrap'),
    pillSong: $('vm-pill-song'),
    pillSongSep: $('vm-pill-song-sep'),
    pillArtist: $('vm-pill-artist'),
    miniLyricPill: $('vm-mini-lyric-pill'),
    eqGlyph: $('casa-eq-glyph'),
    midDivider: $('casa-mid-divider'),
    timerSegment: $('casa-timer-segment'),
    focusRingArc: $('vm-focus-ring-arc'),
    focusTaskLabel: $('vm-focus-task-label'),
    focusTimerClock: $('vm-focus-timer-clock'),
    rightDivider: $('casa-right-divider'),
    batteryBadge: $('vm-battery-badge'),

    expandedLayer: $('vm-expanded-layer'),
    m6Eyes: $('vm-m6-eyes'),
    m6EyesBtn: $('vm-m6-eyes-btn'),
    m6TabButtons: Array.from(document.querySelectorAll('[data-m6-tab]')),
    m6MusicTab: $('vm-m6-music-tab'),
    m6FocusTab: $('vm-m6-focus-tab'),
    m6DropzoneTab: $('vm-m6-dropzone-tab'),
    m6IbadahTab: $('vm-m6-ibadah-tab'),
    m6CalcTab: $('vm-m6-calc-tab'),
    m6CalendarTab: $('vm-m6-calendar-tab'),
    m6ReminderChip: $('vm-m6-reminder-chip'),
    m6ReminderChipText: $('vm-m6-reminder-chip-text'),
    m6DropBadge: $('vm-m6-drop-badge'),
    collapseBtn: $('vm-notch-collapse-btn'),
    expandedPrayerBanner: $('vm-expanded-prayer-banner'),
    expandedPrayerEyes: $('vm-expanded-prayer-eyes'),
    expandedPrayerLabel: $('vm-expanded-prayer-label'),
    expandedPrayerTime: $('vm-expanded-prayer-time'),
    expandedPrayerStopBtn: $('vm-expanded-prayer-stop-btn'),
    expandedReminderBanner: $('vm-expanded-reminder-banner'),
    expandedReminderEyes: $('vm-expanded-reminder-eyes'),
    expandedReminderLabel: $('vm-expanded-reminder-label'),
    expandedReminderTime: $('vm-expanded-reminder-time'),
    expandedReminderSnoozeBtn: $('vm-expanded-reminder-snooze-btn'),
    expandedReminderDismissBtn: $('vm-expanded-reminder-dismiss-btn'),

    expMusic: $('vm-exp-music'),
    expFocus: $('vm-exp-focus'),
    expControl: $('vm-exp-control'),
    expDropzone: $('vm-exp-dropzone'),
    expIbadah: $('vm-exp-ibadah'),
    expCalc: $('vm-exp-calc'),
    expCalendar: $('vm-exp-calendar'),
    ccModBar: $('vm-cc-mod-bar'),
    ccModPrev: $('vm-cc-mod-prev'),
    ccModNext: $('vm-cc-mod-next'),
    ccToggleMusic: $('vm-cc-toggle-music'),
    ccToggleFocus: $('vm-cc-toggle-focus'),
    ccToggleDropzone: $('vm-cc-toggle-dropzone'),
    ccToggleIbadah: $('vm-cc-toggle-ibadah'),
    ccToggleCalc: $('vm-cc-toggle-calc'),
    ccToggleCalendar: $('vm-cc-toggle-calendar'),
    calMonthLabel: $('vm-cal-month-label'),
    calPrevBtn: $('vm-cal-prev-btn'),
    calTodayBtn: $('vm-cal-today-btn'),
    calNextBtn: $('vm-cal-next-btn'),
    calGrid: $('vm-cal-grid'),
    calSelectedLabel: $('vm-cal-selected-label'),
    calCountBadge: $('vm-cal-count-badge'),
    simRemH15Btn: $('vm-sim-rem-h15-btn'),
    simRemT0Btn: $('vm-sim-rem-t0-btn'),
    calAddForm: $('vm-cal-add-form'),
    calTitleInput: $('vm-cal-title-input'),
    calTimeInput: $('vm-cal-time-input'),
    calRepeatSelect: $('vm-cal-repeat-select'),
    calAgendaList: $('vm-cal-agenda-list'),
    ccWifiBtn: $('vm-cc-wifi-btn'),
    ccWifiSub: $('vm-cc-wifi-sub'),
    ccWifiDrawer: $('vm-cc-wifi-drawer'),
    ccWifiCloseBtn: $('vm-cc-wifi-close-btn'),
    ccPortalSimBtn: $('vm-cc-portal-sim-btn'),
    ccPortalBar: $('vm-cc-portal-bar'),
    ccPortalOpenBtn: $('vm-cc-portal-open-btn'),
    wifiStatusStudio: $('vm-wifi-status-studio'),
    wifiPwdToggle: $('vm-wifi-pwd-toggle'),
    wifiPwdForm: $('vm-wifi-pwd-form'),
    wifiPwdInput: $('vm-wifi-pwd-input'),
    wifiEntBtn: $('vm-wifi-ent-btn'),
    ccWifiNote: $('vm-cc-wifi-note'),
    calcSubButtons: Array.from(document.querySelectorAll('[data-calc-sub]')),
    calcPane: $('vm-calc-pane'),
    convPane: $('vm-conv-pane'),
    calcInput: $('vm-calc-input'),
    calcResult: $('vm-calc-result'),
    calcCopyBtn: $('vm-calc-copy-btn'),
    calcClearBtn: $('vm-calc-clear-btn'),
    calcKeypadButtons: Array.from(document.querySelectorAll('#vm-calc-keypad [data-calc-key]')),
    convSearchRow: $('vm-conv-search-row'),
    convCurrencySearch: $('vm-conv-currency-search'),
    convFxStatus: $('vm-conv-fx-status'),
    convCatSelect: $('vm-conv-cat'),
    convInput: $('vm-conv-input'),
    convFromSelect: $('vm-conv-from'),
    convToSelect: $('vm-conv-to'),
    convSwapBtn: $('vm-conv-swap-btn'),
    convResult: $('vm-conv-result'),
    convCopyBtn: $('vm-conv-copy-btn'),
    ibadahNextHeading: $('vm-ibadah-next-heading'),
    ibadahCountdown: $('vm-ibadah-countdown'),
    ibadahPreviewPill: $('vm-ibadah-preview-pill'),
    ibadahRefreshBtn: $('vm-ibadah-refresh-btn'),
    ibadahGrid: $('vm-ibadah-grid'),
    ibadahPrayerButtons: Array.from(document.querySelectorAll('#vm-ibadah-grid [data-prayer-preview]')),
    ibadahPrayerDots: Array.from(document.querySelectorAll('#vm-ibadah-curve-svg .vm-prayer-dot')),
    ibadahNextHalo: $('vm-ibadah-next-halo'),
    ibadahPassedGrad: $('vm-passed-sky-grad'),
    ibadahCometGrad: $('vm-comet-tail'),
    ibadahRemainingPath: $('vm-ibadah-remaining-path'),
    ibadahPassedPath: $('vm-ibadah-passed-path'),
    ibadahCometPath: $('vm-ibadah-comet-path'),
    ibadahCelestialOrb: $('vm-ibadah-celestial-orb'),
    ibadahOrbGlow: $('vm-ibadah-orb-glow'),
    ibadahOrbBacking: $('vm-ibadah-orb-backing'),
    ibadahOrbGlyph: $('vm-ibadah-orb-glyph'),
    passedGradStart: $('vm-passed-grad-start'),
    passedGradEnd: $('vm-passed-grad-end'),
    cometGradStart: $('vm-comet-grad-start'),
    cometGradMid: $('vm-comet-grad-mid'),
    cometGradEnd: $('vm-comet-grad-end'),

    musicSubButtons: Array.from(document.querySelectorAll('[data-music-sub]')),
    musicSubPlayer: $('vm-music-sub-player'),
    musicSubPlaylists: $('vm-music-sub-playlists'),
    expPlaylistList: $('vm-exp-playlist-list'),
    expAudioLabel: $('vm-exp-audio-label'),
    expRepeatBtn: $('vm-exp-repeat-btn'),
    expRepeatLabel: $('vm-exp-repeat-label'),
    expTrackTitle: $('vm-exp-track-title'),
    expTrackArtist: $('vm-exp-track-artist'),
    expSaveBtn: $('vm-exp-save-btn'),
    expLyricsToggle: $('vm-exp-lyrics-toggle'),
    expSearchBtn: $('vm-exp-search-btn'),
    expQueueToggle: $('vm-exp-queue-toggle'),
    expQueuePopout: $('vm-exp-queue-popout'),
    expQueueTitle: $('vm-exp-queue-title'),
    expQueueCount: $('vm-exp-queue-count'),
    expQueueClose: $('vm-exp-queue-close'),
    expLyricsPane: $('vm-exp-lyrics-pane'),
    scrubElapsed: $('vm-scrub-elapsed'),
    scrubFill: $('vm-scrub-fill'),
    scrubTotal: $('vm-scrub-total'),
    expPrevBtn: $('vm-exp-prev-btn'),
    expPlayBtn: $('vm-exp-play-btn'),
    expNextBtn: $('vm-exp-next-btn'),
    expQueueList: $('vm-exp-queue-list'),
    expLyricsScroll: $('vm-exp-lyrics-scroll'),
    idleLyricBtn: $('vm-idle-lyric-btn'),

    expFocusTaskHead: $('vm-exp-focus-task-head'),
    focusTimerIco: $('vm-focus-timer-ico'),
    expFocusEnds: $('vm-exp-focus-ends'),
    expRingArc: $('vm-exp-ring-arc'),
    expRingPct: $('vm-exp-ring-pct'),
    expTimerDigits: $('vm-exp-timer-digits'),
    presetChips: Array.from(document.querySelectorAll('[data-preset-mins]')),
    expTimerBtn: $('vm-exp-timer-btn'),
    expTodoCount: $('vm-exp-todo-count'),
    expTodoList: $('vm-exp-todo-list'),

    ccBtBtn: $('vm-cc-bt-btn'),
    ccBtSub: $('vm-cc-bt-sub'),
    ccWiredBtn: $('vm-cc-wired-btn'),
    expRestBtn: $('vm-exp-rest-btn'),
    ccVolSlider: $('vm-cc-vol-slider'),
    ccVolVal: $('vm-cc-vol-val'),
    ccBrightSlider: $('vm-cc-bright-slider'),
    ccBrightVal: $('vm-cc-bright-val'),

    dropzonePrompt: $('vm-dropzone-prompt'),
    droppedItems: $('vm-dropped-items'),
    dropzoneCount: $('vm-dropzone-count'),
    dropzoneUndoBtn: $('vm-dropzone-undo-btn'),
    dropzoneConnectBtn: $('vm-dropzone-connect-btn'),
    dropzonePasteBtn: $('vm-dropzone-paste-btn'),
    copyBackBtn: $('vm-copy-back-btn'),
    dropzoneConnectPod: $('vm-dropzone-connect-pod'),
    dzConnectStatus: $('vm-dz-connect-status'),
    dzConnectClose: $('vm-dz-connect-close'),
    dzIfaceSelect: $('vm-dz-iface-select'),
    dzConnectUrl: $('vm-dz-connect-url'),
    dzSimPhoneBtn: $('vm-dz-sim-phone-btn'),

    // Desktop workspace scenes
    sceneResting: $('scene-resting'),
    sceneLyrics: $('scene-lyrics'),
    sceneTodo: $('scene-todo'),
    sceneHud: $('scene-hud'),
    sceneDropzone: $('scene-dropzone'),
    sceneIbadah: $('scene-ibadah'),
    ibadahStatusTag: $('vm-ibadah-status-tag'),
    ibadahToggleBtn: $('vm-ibadah-toggle-btn'),
    simPrayerIdleBtn: $('vm-sim-prayer-idle-btn'),
    simPrayerBannerBtn: $('vm-sim-prayer-banner-btn'),

    desktopTime: $('vm-desktop-time'),
    clockStatus: $('vm-clock-status'),
    sceneToggleRestBtn: $('scene-toggle-rest-btn'),
    sceneToggleExpandBtn: $('scene-toggle-expand-btn'),
    lyricStage: $('vm-lyric-stage'),
    queueList: $('vm-queue-list'),
    queueCountTag: $('vm-queue-count-tag'),
    sceneLyricMinimizeBtn: $('scene-lyric-minimize-btn'),
    todoList: $('vm-todo-list'),
    todoForm: $('vm-todo-form'),
    todoInput: $('vm-todo-input'),
    todoProgressText: $('vm-todo-progress-text'),
    focusEyeBadge: $('vm-focus-eye-badge'),
    todoDualBtn: $('vm-todo-dual-btn'),
    todoTimerBtn: $('vm-todo-timer-btn'),
    hudReadout: $('vm-hud-readout'),
    brightnessSlider: $('vm-brightness-slider'),
    brightnessPct: $('vm-brightness-pct'),
    volumeSlider: $('vm-volume-slider'),
    volumePct: $('vm-volume-pct'),
    simBtBtn: $('vm-sim-bt-btn'),
    simWiredBtn: $('vm-sim-wired-btn'),
    desktopFiles: $('vm-desktop-files'),
    simDropAllBtn: $('vm-sim-drop-all-btn'),

    modeButtons: Array.from(document.querySelectorAll('[data-vm-mode]')),
    replayIntroBtn: $('replay-intro-btn'),

    // Download CTA & SHA-256
    primaryDownloadBtn: $('primary-download-btn'),
    primaryDownloadLabel: $('primary-download-label'),
    downloadSizeNote: $('download-size-note'),
    downloadSizeText: $('download-size-text'),
    downloadCountText: $('download-count-text'),
    downloadSmartScreenGuide: $('download-smartscreen-guide'),
    copyShaBtn: $('copy-sha-btn'),
    shaValueExe: $('sha-value-exe'),

    // Ratings & Reviews (Play Store Style)
    reviewsAvgScore: $('reviews-avg-score'),
    reviewsAvgStars: $('reviews-avg-stars'),
    reviewsTotalCount: $('reviews-total-count'),
    reviewsSummaryHint: $('reviews-summary-hint'),
    reviewsBars: $('reviews-bars'),
    reviewForm: $('review-form'),
    reviewStarPicker: $('review-star-picker'),
    reviewRatingDesc: $('review-rating-desc'),
    revName: $('rev-name'),
    revComment: $('rev-comment'),
    revCharCount: $('rev-char-count'),
    revWebsiteHp: $('rev-website-hp'),
    revSubmitBtn: $('rev-submit-btn'),
    revStatus: $('rev-status'),
    reviewsFilterBar: $('reviews-filter-bar'),
    reviewsSortSelect: $('reviews-sort-select'),
    reviewsList: $('reviews-list'),
    reviewsEmpty: $('reviews-empty'),
    reviewsMoreWrap: $('reviews-more-wrap'),
    reviewsLoadMoreBtn: $('reviews-load-more'),
  };

  function createSvgNode(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => {
      node.setAttribute(k, String(v));
    });
    return node;
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function formatClockHHMM(date = new Date()) {
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function formatDateShort(date = new Date()) {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  }

  function formatMMSS(sec) {
    const safe = Math.max(0, Math.floor(sec));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /**
   * 1:1 Port of `src/components/companion/CasaCompanionAvatar.tsx` SVG paths.
   */
  function renderCompanionAvatar(svgEl, expr) {
    if (!svgEl) return;
    clearNode(svgEl);
    svgEl.setAttribute('data-companion-expression', expr || 'idle');

    const heartPath =
      'M 25,13.5 L 24.3,12.8 C 21.1,10.0 19.6,8.3 19.6,6.1 C 19.6,4.4 20.9,3.1 22.5,3.1 C 23.6,3.1 24.5,3.7 25,4.6 C 25.5,3.7 26.4,3.1 27.5,3.1 C 29.1,3.1 30.4,4.4 30.4,6.1 C 30.4,8.3 28.9,10.0 25.7,12.8 Z';

    // Prayer expression (✦ ☾ — Star left eye + Crescent Moon right eye)
    if (expr === 'prayer') {
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 8.5,1.8 Q 8.9,7.4 14.5,8 Q 8.9,8.6 8.5,14.2 Q 8.1,8.6 2.5,8 Q 8.1,7.4 8.5,1.8 Z',
          fill: 'var(--vm-prayer-accent, #ffffff)',
        })
      );
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 27.2,2.7 C 21.0,2.9 20.6,13.1 27.2,13.3 C 24.0,11.8 24.0,4.2 27.2,2.7 Z',
          fill: 'var(--vm-prayer-accent, #ffffff)',
        })
      );
      return;
    }

    // Reminder T-0 expression (◉ ♥ — Pulsing left circle+dot + Heart right eye intact)
    if (expr === 'reminder_t0') {
      svgEl.appendChild(
        createSvgNode('circle', {
          cx: 8,
          cy: 8,
          r: 5.2,
          fill: 'none',
          stroke: '#fb7185',
          'stroke-width': 1.7,
        })
      );
      svgEl.appendChild(
        createSvgNode('circle', {
          cx: 8,
          cy: 8,
          r: 2.2,
          fill: '#fb7185',
        })
      );
      svgEl.appendChild(createSvgNode('path', { d: heartPath, fill: '#ffffff' }));
      return;
    }

    // Left eye
    if (expr === 'music') {
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 9.8,11.6 L 9.8,3.2 L 14.2,4.8',
          fill: 'none',
          stroke: '#ffffff',
          'stroke-width': 1.9,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        })
      );
      svgEl.appendChild(
        createSvgNode('ellipse', {
          cx: 6.8,
          cy: 11.6,
          rx: 3.0,
          ry: 2.2,
          transform: 'rotate(-18 6.8 11.6)',
          fill: '#ffffff',
        })
      );
    } else if (expr === 'focus' || expr === 'dual_active') {
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 4.2,3.0 L 12.2,5.6',
          fill: 'none',
          stroke: '#ffffff',
          'stroke-width': 1.9,
          'stroke-linecap': 'round',
        })
      );
      svgEl.appendChild(
        createSvgNode('circle', {
          cx: 8.4,
          cy: 9.8,
          r: 2.7,
          fill: '#ffffff',
        })
      );
    } else if (expr === 'drop_zone') {
      // ◈ crisp geometric diamond package (distinct from ✦ prayer sparkle)
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 8,2.2 L 13.8,8 L 8,13.8 L 2.2,8 Z',
          fill: 'none',
          stroke: '#ffffff',
          'stroke-width': 1.7,
          'stroke-linejoin': 'round',
        })
      );
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 8,5.4 L 10.6,8 L 8,10.6 L 5.4,8 Z',
          fill: '#ffffff',
        })
      );
    } else {
      // ×
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 3.5,3.5 L 12.5,12.5 M 12.5,3.5 L 3.5,12.5',
          fill: 'none',
          stroke: '#ffffff',
          'stroke-width': 2.1,
          'stroke-linecap': 'round',
        })
      );
    }

    // Right eye (♥ kept intact unless dual_active)
    if (expr === 'dual_active') {
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 26.2,11.6 L 26.2,3.2 L 30.6,4.8',
          fill: 'none',
          stroke: '#ffffff',
          'stroke-width': 1.9,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        })
      );
      svgEl.appendChild(
        createSvgNode('ellipse', {
          cx: 23.2,
          cy: 11.6,
          rx: 3.0,
          ry: 2.2,
          transform: 'rotate(-18 23.2 11.6)',
          fill: '#ffffff',
        })
      );
    } else {
      svgEl.appendChild(createSvgNode('path', { d: heartPath, fill: '#ffffff' }));
    }
  }

  function renderCompactRestingLeftEye(svgEl, hasDropItems) {
    if (!svgEl) return;
    clearNode(svgEl);
    svgEl.setAttribute('data-drop-eye', hasDropItems ? 'true' : 'false');
    if (hasDropItems) {
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 9,2.2 L 15.8,9 L 9,15.8 L 2.2,9 Z',
          fill: 'none',
          stroke: '#ffffff',
          'stroke-width': 2.0,
          'stroke-linejoin': 'round',
        })
      );
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 9,6.0 L 12.0,9 L 9,12.0 L 6.0,9 Z',
          fill: '#ffffff',
        })
      );
    } else {
      svgEl.appendChild(
        createSvgNode('path', {
          d: 'M 3.5,3.5 L 14.5,14.5 M 14.5,3.5 L 3.5,14.5',
          fill: 'none',
          stroke: '#ffffff',
          'stroke-width': 2.4,
          'stroke-linecap': 'round',
        })
      );
    }
  }

  const SKY_HOUR_STOPS = [
    [0.0, [148, 163, 184]],
    [4.5, [148, 163, 184]],
    [5.0, [203, 213, 225]],
    [5.25, [235, 224, 184]],
    [6.5, [253, 230, 138]],
    [7.0, [253, 230, 138]],
    [10.5, [254, 240, 138]],
    [11.0, [255, 251, 235]],
    [14.5, [255, 251, 235]],
    [15.0, [252, 211, 77]],
    [16.5, [252, 211, 77]],
    [17.0, [251, 146, 60]],
    [17.75, [251, 146, 60]],
    [18.0, [147, 197, 253]],
    [21.5, [203, 213, 225]],
    [24.0, [148, 163, 184]],
  ];

  function sampleSkyRgbByHour(hourFloat) {
    const h = ((hourFloat % 24) + 24) % 24;
    for (let i = 0; i < SKY_HOUR_STOPS.length - 1; i += 1) {
      const [h1, c1] = SKY_HOUR_STOPS[i];
      const [h2, c2] = SKY_HOUR_STOPS[i + 1];
      if (h >= h1 && h <= h2) {
        const f = Math.max(0, Math.min(1, (h - h1) / Math.max(0.0001, h2 - h1)));
        return [
          Math.round(c1[0] + (c2[0] - c1[0]) * f),
          Math.round(c1[1] + (c2[1] - c1[1]) * f),
          Math.round(c1[2] + (c2[2] - c1[2]) * f),
        ];
      }
    }
    return [147, 197, 253];
  }

  function rgbToHex(rgb) {
    return (
      '#' +
      rgb
        .map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0'))
        .join('')
    );
  }

  function evalCatmullRom(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return {
      x:
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
      y:
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
    };
  }

  function sampleSplinePoint(u) {
    const maxSeg = CURVE_CONTROL_POINTS.length - 1;
    const clamped = Math.max(0, Math.min(maxSeg, u));
    const segIdx = Math.min(maxSeg - 1, Math.floor(clamped));
    const localT = clamped - segIdx;
    const p0 = CURVE_CONTROL_POINTS[Math.max(0, segIdx - 1)];
    const p1 = CURVE_CONTROL_POINTS[segIdx];
    const p2 = CURVE_CONTROL_POINTS[Math.min(maxSeg, segIdx + 1)];
    const p3 = CURVE_CONTROL_POINTS[Math.min(maxSeg, segIdx + 2)];
    return evalCatmullRom(p0, p1, p2, p3, localT);
  }

  function buildPathFromRange(uStart, uEnd, steps = 40) {
    if (uEnd <= uStart) return '';
    const count = Math.max(2, steps);
    const parts = [];
    for (let i = 0; i <= count; i += 1) {
      const u = uStart + ((uEnd - uStart) * i) / count;
      const pt = sampleSplinePoint(u);
      parts.push(`${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)},${pt.y.toFixed(1)}`);
    }
    return parts.join(' ');
  }

  function computeDemoProgressU(simMinutes) {
    const t0 = DEMO_PRAYERS[0].minutes;
    const t4 = DEMO_PRAYERS[4].minutes;
    if (simMinutes <= t0) {
      const ratio = Math.max(0, Math.min(1, 1 - (t0 - simMinutes) / 240));
      return 0.15 + ratio * 0.85;
    }
    for (let i = 0; i < 4; i += 1) {
      const a = DEMO_PRAYERS[i].minutes;
      const b = DEMO_PRAYERS[i + 1].minutes;
      if (simMinutes >= a && simMinutes <= b) {
        const frac = Math.max(0, Math.min(1, (simMinutes - a) / Math.max(1, b - a)));
        return 1 + i + frac;
      }
    }
    const nightRatio = Math.max(0, Math.min(1, (simMinutes - t4) / 95));
    return 5 + nightRatio * 0.85;
  }

  function getActiveDemoPrayerIndex() {
    const idx = DEMO_PRAYERS.findIndex((p) => p.key === state.ibadahPreviewKey);
    return idx >= 0 ? idx : 1;
  }

  function computeDemoCountdownSeconds(activeIdx) {
    const active = DEMO_PRAYERS[activeIdx] || DEMO_PRAYERS[1];
    const nextIdx = (activeIdx + 1) % DEMO_PRAYERS.length;
    const next = DEMO_PRAYERS[nextIdx];
    const diffMin =
      nextIdx === 0
        ? 24 * 60 - active.previewMinutes + next.minutes
        : Math.max(1, next.minutes - active.previewMinutes);
    return diffMin * 60;
  }

  function selectIbadahPreviewPhase(prayerKey) {
    const idx = DEMO_PRAYERS.findIndex((p) => p.key === prayerKey);
    if (idx < 0) return;
    state.ibadahPreviewKey = DEMO_PRAYERS[idx].key;
    state.prayerCountdownSeconds = computeDemoCountdownSeconds(idx);
    syncCapsuleUI();
  }

  function syncIbadahShowcasePhase() {
    if (!el.expIbadah || !el.ibadahOrbGlyph) return;

    const activeIdx = getActiveDemoPrayerIndex();
    const activePrayer = DEMO_PRAYERS[activeIdx];
    const nextIdx = (activeIdx + 1) % DEMO_PRAYERS.length;
    const nextPrayer = DEMO_PRAYERS[nextIdx];

    // Pure simulated showcase clock (never dependent on visitor's browser local time)
    const simMinutes = activePrayer.previewMinutes;
    const hourFloat = simMinutes / 60;
    const phase =
      hourFloat < 5.0 || hourFloat >= 18.0
        ? 'moon'
        : hourFloat < 7.0
        ? 'sunrise'
        : hourFloat < 15.75
        ? 'sun'
        : 'sunset';

    const activeRgb = sampleSkyRgbByHour(hourFloat);
    const startRgb =
      phase === 'moon' ? [148, 163, 184] : sampleSkyRgbByHour(hourFloat - 2.0);
    const activeHex = rgbToHex(activeRgb);
    const startHex = rgbToHex(startRgb);
    const [r, g, b] = activeRgb;

    // 1. Sync sky CSS variables & preview pill / next heading / alert text
    const prayerThemeColors = {
      subuh: { hex: '#FDE68A', rgb: [253, 230, 138] },
      dzuhur: { hex: '#FFFBEB', rgb: [255, 251, 235] },
      ashar: { hex: '#FCD34D', rgb: [252, 211, 77] },
      maghrib: { hex: '#FB923C', rgb: [251, 146, 60] },
      isya: { hex: '#93C5FD', rgb: [147, 197, 253] },
    };
    const t0Theme = prayerThemeColors[activePrayer.key] || { hex: activeHex, rgb: [r, g, b] };
    const [pr, pg, pb] = t0Theme.rgb;

    el.expIbadah.style.setProperty('--vm-ibadah-sky', activeHex);
    el.expIbadah.style.setProperty('--vm-ibadah-sky-bg', `rgba(${r}, ${g}, ${b}, 0.08)`);
    el.expIbadah.style.setProperty('--vm-ibadah-sky-border', `rgba(${r}, ${g}, ${b}, 0.55)`);
    el.expIbadah.setAttribute('data-preview-prayer', activePrayer.key);

    if (el.capsule) {
      el.capsule.style.setProperty('--vm-prayer-accent', t0Theme.hex);
      el.capsule.style.setProperty('--vm-prayer-glow', `rgba(${pr}, ${pg}, ${pb}, 0.44)`);
      el.capsule.style.setProperty('--vm-prayer-outer-shadow', `rgba(${pr}, ${pg}, ${pb}, 0.32)`);
      el.capsule.style.setProperty('--vm-prayer-border', `rgba(${pr}, ${pg}, ${pb}, 0.30)`);
      el.capsule.style.setProperty('--vm-prayer-tint', `rgba(${pr}, ${pg}, ${pb}, 0.08)`);
    }

    if (el.ibadahNextHeading) el.ibadahNextHeading.textContent = nextPrayer.upper;
    if (el.ibadahPreviewPill) {
      el.ibadahPreviewPill.textContent = `Preview ${activePrayer.previewTimeLabel}`;
    }
    const alertLabel = `Adzan ${activePrayer.label}`;
    if (el.prayerAlertTitle) el.prayerAlertTitle.textContent = alertLabel;
    if (el.prayerAlertTime) el.prayerAlertTime.textContent = activePrayer.time;
    if (el.expandedPrayerLabel) el.expandedPrayerLabel.textContent = alertLabel;
    if (el.expandedPrayerTime) el.expandedPrayerTime.textContent = activePrayer.time;

    // 2. Recompute Catmull-Rom parabolic curve paths & celestial orb position
    const u = computeDemoProgressU(simMinutes);
    const orbPt = sampleSplinePoint(u);
    const cometStartU = Math.max(0, u - 0.95);
    const cometStartPt = sampleSplinePoint(cometStartU);
    const startPt = CURVE_CONTROL_POINTS[0];
    const maxU = CURVE_CONTROL_POINTS.length - 1;

    if (el.ibadahPassedPath) {
      el.ibadahPassedPath.setAttribute('d', buildPathFromRange(0, u, 36));
    }
    if (el.ibadahRemainingPath) {
      el.ibadahRemainingPath.setAttribute('d', buildPathFromRange(u, maxU, 36));
    }
    if (el.ibadahCometPath) {
      el.ibadahCometPath.setAttribute('d', buildPathFromRange(cometStartU, u, 18));
    }
    if (el.ibadahPassedGrad) {
      el.ibadahPassedGrad.setAttribute('x1', startPt.x.toFixed(1));
      el.ibadahPassedGrad.setAttribute('y1', startPt.y.toFixed(1));
      el.ibadahPassedGrad.setAttribute('x2', orbPt.x.toFixed(1));
      el.ibadahPassedGrad.setAttribute('y2', orbPt.y.toFixed(1));
    }
    if (el.ibadahCometGrad) {
      el.ibadahCometGrad.setAttribute('x1', cometStartPt.x.toFixed(1));
      el.ibadahCometGrad.setAttribute('y1', cometStartPt.y.toFixed(1));
      el.ibadahCometGrad.setAttribute('x2', orbPt.x.toFixed(1));
      el.ibadahCometGrad.setAttribute('y2', orbPt.y.toFixed(1));
    }

    if (el.passedGradStart) el.passedGradStart.setAttribute('stop-color', startHex);
    if (el.passedGradEnd) el.passedGradEnd.setAttribute('stop-color', activeHex);
    if (el.cometGradStart) el.cometGradStart.setAttribute('stop-color', startHex);
    if (el.cometGradMid) el.cometGradMid.setAttribute('stop-color', activeHex);
    if (el.cometGradEnd) el.cometGradEnd.setAttribute('stop-color', activeHex);

    if (el.ibadahOrbGlow) {
      el.ibadahOrbGlow.setAttribute('cx', orbPt.x.toFixed(1));
      el.ibadahOrbGlow.setAttribute('cy', orbPt.y.toFixed(1));
      el.ibadahOrbGlow.setAttribute('fill', `rgba(${r}, ${g}, ${b}, 0.36)`);
    }
    if (el.ibadahOrbBacking) {
      el.ibadahOrbBacking.setAttribute('cx', orbPt.x.toFixed(1));
      el.ibadahOrbBacking.setAttribute('cy', orbPt.y.toFixed(1));
    }
    if (el.ibadahOrbGlyph) {
      el.ibadahOrbGlyph.setAttribute(
        'transform',
        `translate(${(orbPt.x - 6.5).toFixed(1)}, ${(orbPt.y - 6.5).toFixed(1)})`
      );
    }
    if (el.ibadahCelestialOrb) {
      el.ibadahCelestialOrb.setAttribute('data-celestial-phase', phase);
      el.ibadahCelestialOrb.setAttribute('data-orb-x', orbPt.x.toFixed(1));
    }

    // 3. Keep 5 prayer anchor dots neutral monochrome (#E4E4E7 / #FFFFFF / #000000) & move next halo
    if (el.ibadahNextHalo) {
      el.ibadahNextHalo.setAttribute('cx', String(nextPrayer.anchor.x));
      el.ibadahNextHalo.setAttribute('cy', String(nextPrayer.anchor.y));
    }
    el.ibadahPrayerDots.forEach((dotEl, idx) => {
      const isNext = idx === nextIdx;
      const isPassed = !isNext && (nextIdx === 0 || idx < nextIdx);
      if (isNext) {
        dotEl.setAttribute('r', '3');
        dotEl.setAttribute('fill', '#FFFFFF');
        dotEl.setAttribute('fill-opacity', '1');
        dotEl.setAttribute('stroke', '#FFFFFF');
        dotEl.setAttribute('stroke-width', '1.2');
      } else if (isPassed) {
        dotEl.setAttribute('r', '2.2');
        dotEl.setAttribute('fill', '#E4E4E7');
        dotEl.setAttribute('fill-opacity', '0.65');
        dotEl.setAttribute('stroke', '#E4E4E7');
        dotEl.setAttribute('stroke-width', '1.1');
      } else {
        dotEl.setAttribute('r', '2.1');
        dotEl.setAttribute('fill', '#000000');
        dotEl.setAttribute('fill-opacity', '1');
        dotEl.setAttribute('stroke', 'rgba(255,255,255,0.34)');
        dotEl.setAttribute('stroke-width', '1.1');
      }
    });

    // 4. Sync 5 clickable prayer cards (active preview marker + single NEXT tag)
    el.ibadahPrayerButtons.forEach((btn, idx) => {
      const item = DEMO_PRAYERS[idx];
      if (!item) return;
      const isPreview = item.key === activePrayer.key;
      const isNext = idx === nextIdx;
      const isPassed = !isNext && (nextIdx === 0 || idx < nextIdx);

      btn.classList.toggle('passed', isPassed);
      btn.classList.toggle('next', isNext);
      btn.setAttribute('data-preview-active', isPreview ? 'true' : 'false');
      btn.setAttribute('aria-pressed', isPreview ? 'true' : 'false');

      let tag = btn.querySelector('.casa-ibadah-next-tag');
      if (isNext) {
        if (!tag) {
          tag = document.createElement('span');
          tag.className = 'casa-ibadah-next-tag';
          tag.textContent = 'NEXT';
          btn.appendChild(tag);
        }
      } else if (tag) {
        tag.remove();
      }
    });

    // 5. Render 13x13 celestial glyph matching simulated phase
    clearNode(el.ibadahOrbGlyph);
    if (phase === 'sunrise') {
      el.ibadahOrbGlyph.appendChild(
        createSvgNode('line', { x1: 1.5, y1: 9.6, x2: 11.5, y2: 9.6, stroke: activeHex, 'stroke-width': 1.15, 'stroke-linecap': 'round' })
      );
      el.ibadahOrbGlyph.appendChild(
        createSvgNode('path', { d: 'M 3.3,9.6 A 3.2,3.2 0 0 1 9.7,9.6 Z', fill: activeHex })
      );
      [
        [6.5, 2.2, 6.5, 3.8],
        [3.1, 3.8, 4.1, 4.9],
        [9.9, 3.8, 8.9, 4.9],
      ].forEach(([x1, y1, x2, y2]) => {
        el.ibadahOrbGlyph.appendChild(
          createSvgNode('line', { x1, y1, x2, y2, stroke: activeHex, 'stroke-width': 1.1, 'stroke-linecap': 'round' })
        );
      });
    } else if (phase === 'sun') {
      el.ibadahOrbGlyph.appendChild(createSvgNode('circle', { cx: 6.5, cy: 6.5, r: 2.7, fill: activeHex }));
      [
        [6.5, 1.5], [10.0, 3.0], [11.5, 6.5], [10.0, 10.0],
        [6.5, 11.5], [3.0, 10.0], [1.5, 6.5], [3.0, 3.0],
      ].forEach(([cx, cy]) => {
        el.ibadahOrbGlyph.appendChild(createSvgNode('circle', { cx, cy, r: 0.72, fill: activeHex }));
      });
    } else if (phase === 'sunset') {
      el.ibadahOrbGlyph.appendChild(
        createSvgNode('path', { d: 'M 3.2,9.2 A 3.3,3.3 0 0 1 9.8,9.2 Z', fill: activeHex })
      );
      el.ibadahOrbGlyph.appendChild(
        createSvgNode('line', { x1: 1.5, y1: 9.2, x2: 11.5, y2: 9.2, stroke: activeHex, 'stroke-width': 1.15, 'stroke-linecap': 'round' })
      );
      el.ibadahOrbGlyph.appendChild(
        createSvgNode('line', { x1: 3.8, y1: 11.2, x2: 9.2, y2: 11.2, stroke: activeHex, 'stroke-width': 1.05, 'stroke-linecap': 'round', 'stroke-opacity': 0.55 })
      );
    } else {
      el.ibadahOrbGlyph.appendChild(
        createSvgNode('path', { d: 'M 8.5,2.0 C 3.3,2.3 2.9,10.7 8.5,11.0 C 5.7,9.6 5.7,3.4 8.5,2.0 Z', fill: activeHex })
      );
      el.ibadahOrbGlyph.appendChild(createSvgNode('circle', { cx: 10.2, cy: 3.6, r: 0.95, fill: activeHex }));
    }
  }

  function renderHudIcon(kind) {
    if (!el.hudIcon) return;
    clearNode(el.hudIcon);
    const svg = createSvgNode('svg', {
      width: 14,
      height: 14,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    if (kind === 'bluetooth') {
      svg.appendChild(createSvgNode('polyline', { points: '6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5' }));
    } else if (kind === 'wired') {
      svg.appendChild(createSvgNode('path', { d: 'M3 18v-6a9 9 0 0 1 18 0v6' }));
      svg.appendChild(createSvgNode('path', { d: 'M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z' }));
    } else if (kind === 'brightness') {
      svg.appendChild(createSvgNode('circle', { cx: 12, cy: 12, r: 4 }));
      svg.appendChild(
        createSvgNode('path', {
          d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
        })
      );
    } else {
      svg.appendChild(createSvgNode('polygon', { points: '11 5 6 9 2 9 2 15 6 15 11 19 11 5' }));
      svg.appendChild(createSvgNode('path', { d: 'M15.54 8.46a5 5 0 0 1 0 7.07' }));
    }
    el.hudIcon.appendChild(svg);
  }

  function getActiveTrack() {
    return QUEUE_TRACKS[state.trackIndex] || QUEUE_TRACKS[0];
  }

  function showHudChip(kind, label, detail, showBar = false) {
    if (state.hudTimerId) {
      window.clearTimeout(state.hudTimerId);
      state.hudTimerId = null;
    }
    state.hudKind = kind;
    state.hudLabel = label;
    state.hudDetail = detail;
    renderHudIcon(kind);
    if (el.hudBarWrap) el.hudBarWrap.hidden = !showBar;
    syncCapsuleUI();

    state.hudTimerId = window.setTimeout(() => {
      state.hudKind = '';
      state.hudLabel = '';
      state.hudDetail = '';
      state.hudTimerId = null;
      syncCapsuleUI();
    }, 2500);
  }

  function clearIntroTimers() {
    state.introTimers.forEach((id) => window.clearTimeout(id));
    state.introTimers = [];
  }

  function startIntroMorphSequence() {
    clearIntroTimers();
    if (!el.monitor || !el.introOverlay) return;

    state.mode = 'resting';
    state.expandedTab = 'control';
    state.capsuleState = 'idle';
    state.isRestingSleep = false;
    state.idleLyricMinimized = false;
    state.hudKind = '';

    el.introOverlay.hidden = false;
    el.monitor.setAttribute('data-intro-phase', 'hi');
    syncUI();

    const t1 = window.setTimeout(() => {
      el.monitor.setAttribute('data-intro-phase', 'morph');
    }, 1500);

    const t2 = window.setTimeout(() => {
      el.monitor.setAttribute('data-intro-phase', 'ready');
      el.introOverlay.hidden = true;
      state.isRestingSleep = false;
      state.expression = 'idle';
      syncCapsuleUI();
      syncDesktopScenes();
    }, 2200);

    state.introTimers.push(t1, t2);
  }

  function renderLyricsAndQueue() {
    const track = getActiveTrack();

    // Desktop workspace synced lyrics + Mode 6 capsule synced lyrics
    [el.lyricStage, el.expLyricsScroll].forEach((container, cIdx) => {
      if (!container) return;
      clearNode(container);
      track.lyrics.forEach((line, idx) => {
        const row = document.createElement('div');
        row.className =
          cIdx === 0
            ? idx === state.lyricIndex
              ? 'vm-lyric-row active'
              : 'vm-lyric-row'
            : idx === state.lyricIndex
            ? 'casa-m6-lyric-row active'
            : 'casa-m6-lyric-row';
        row.textContent = line;
        container.appendChild(row);
      });
    });

    if (el.queueCountTag) {
      el.queueCountTag.textContent = `${QUEUE_TRACKS.length} lagu`;
    }
    if (el.expQueueCount) {
      el.expQueueCount.textContent = String(QUEUE_TRACKS.length);
    }

    // Mode 6 Playlists List (`Player | Playlists`)
    if (el.expPlaylistList) {
      clearNode(el.expPlaylistList);
      SAMPLE_PLAYLISTS.forEach((pl) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'casa-q-mini-btn';
        if (pl.id === state.activePlaylistId) {
          btn.setAttribute('aria-current', 'true');
        }
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          state.activePlaylistId = pl.id;
          state.trackIndex = pl.startIdx % QUEUE_TRACKS.length;
          state.lyricIndex = 0;
          state.musicPlaying = true;
          state.musicSubTab = 'player';
          syncUI();
        });

        const nameSpan = document.createElement('span');
        nameSpan.textContent = pl.name;
        const metaSpan = document.createElement('span');
        metaSpan.className = 'tabular';
        metaSpan.textContent = pl.count;
        btn.appendChild(nameSpan);
        btn.appendChild(metaSpan);
        el.expPlaylistList.appendChild(btn);
      });
    }

    // Desktop Queue List & Popout QUEUE Card List
    [el.queueList, el.expQueueList].forEach((listEl, isMini) => {
      if (!listEl) return;
      clearNode(listEl);
      QUEUE_TRACKS.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = isMini ? 'casa-q-mini-btn' : 'vm-queue-btn';
        if (idx === state.trackIndex) {
          btn.setAttribute('aria-current', 'true');
        }
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          state.trackIndex = idx;
          state.lyricIndex = 0;
          state.musicPlaying = true;
          syncUI();
        });

        const titleSpan = document.createElement('span');
        titleSpan.className = isMini ? '' : 'vm-queue-title';
        titleSpan.textContent = item.title;

        const durSpan = document.createElement('span');
        durSpan.className = isMini ? 'tabular' : 'vm-queue-artist tabular';
        durSpan.textContent = isMini ? item.duration : `${item.artist} · ${item.duration}`;

        btn.appendChild(titleSpan);
        btn.appendChild(durSpan);

        if (isMini) {
          listEl.appendChild(btn);
        } else {
          const li = document.createElement('li');
          li.appendChild(btn);
          listEl.appendChild(li);
        }
      });
    });
  }

  function renderTodos() {
    const doneCount = state.todos.filter((t) => t.done).length;
    const totalCount = Math.max(1, state.todos.length);
    const ratio = doneCount / totalCount;

    if (el.todoProgressText) {
      el.todoProgressText.textContent = `${doneCount} / ${state.todos.length} selesai`;
    }
    if (el.expTodoCount) {
      el.expTodoCount.textContent = `${doneCount}/${state.todos.length}`;
    }
    if (el.focusEyeBadge) {
      el.focusEyeBadge.textContent = state.dualIdleActive ? '•̀ ♪ Dual-Idle' : '•̀ ♥ Focus';
    }
    if (el.focusRingArc) {
      el.focusRingArc.style.strokeDashoffset = (SMALL_RING_C * (1 - ratio)).toFixed(2);
    }
    if (el.expRingArc) {
      el.expRingArc.style.strokeDashoffset = (BIG_RING_C * (1 - ratio)).toFixed(2);
    }
    if (el.expRingPct) {
      el.expRingPct.textContent = `${Math.round(ratio * 100)}%`;
    }

    // Desktop To-Do List
    if (el.todoList) {
      clearNode(el.todoList);
      state.todos.forEach((task) => {
        const li = document.createElement('li');
        const label = document.createElement('label');
        label.className = 'vm-todo-item';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'vm-todo-checkbox';
        cb.checked = task.done;
        cb.addEventListener('change', () => {
          task.done = cb.checked;
          syncUI();
        });

        const span = document.createElement('span');
        span.className = task.done ? 'vm-todo-text done' : 'vm-todo-text';
        span.textContent = task.text;

        label.appendChild(cb);
        label.appendChild(span);
        li.appendChild(label);
        el.todoList.appendChild(li);
      });
    }

    // 1:1 Mode 6 ProductivitySplitView Task Rows
    if (el.expTodoList) {
      clearNode(el.expTodoList);
      state.todos.forEach((task) => {
        const row = document.createElement('div');
        row.className = task.done ? 'casa-exp-todo-item done' : 'casa-exp-todo-item';
        row.addEventListener('click', (ev) => {
          ev.stopPropagation();
          task.done = !task.done;
          syncUI();
        });

        const circle = document.createElement('span');
        circle.className = 'casa-round-check';
        circle.textContent = task.done ? '✓' : '';

        const text = document.createElement('span');
        text.textContent = task.text;

        row.appendChild(circle);
        row.appendChild(text);
        el.expTodoList.appendChild(row);
      });
    }
  }

  function renderDropzoneCards() {
    if (el.desktopFiles) {
      clearNode(el.desktopFiles);
      SAMPLE_FILES.filter((file) => !file.hpOnly).forEach((file) => {
        const isDropped = state.droppedIds.includes(file.id);
        const card = document.createElement('div');
        card.className = isDropped ? 'vm-file-card stashed' : 'vm-file-card';
        card.setAttribute('draggable', isDropped ? 'false' : 'true');
        card.setAttribute('data-file-id', file.id);

        const title = document.createElement('div');
        title.className = 'vm-file-name';
        title.textContent = file.name;

        const meta = document.createElement('div');
        meta.className = 'vm-file-meta';
        meta.textContent = isDropped ? 'Parked in Drop Zone' : file.meta;

        card.appendChild(title);
        card.appendChild(meta);

        if (!isDropped) {
          card.addEventListener('dragstart', (ev) => {
            if (ev.dataTransfer) {
              ev.dataTransfer.setData('text/plain', file.id);
              ev.dataTransfer.effectAllowed = 'copyMove';
            }
            card.classList.add('dragging');
            openDropZoneTarget(true);
          });

          card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            if (el.capsule) el.capsule.removeAttribute('data-drop-hover');
          });

          card.addEventListener('pointerdown', (ev) => {
            if (ev.pointerType === 'mouse' && ev.button !== 0) return;
            state.pointerDrag = {
              fileId: file.id,
              startY: ev.clientY,
              moved: false,
            };
            card.classList.add('dragging');
            try {
              card.setPointerCapture(ev.pointerId);
            } catch (_err) {}
          });

          card.addEventListener('pointermove', (ev) => {
            if (!state.pointerDrag || state.pointerDrag.fileId !== file.id) return;
            const dy = state.pointerDrag.startY - ev.clientY;
            if (dy > 14) {
              state.pointerDrag.moved = true;
              openDropZoneTarget(true);
            }
            if (el.monitorScreen) {
              const sRect = el.monitorScreen.getBoundingClientRect();
              const nearTopLip = ev.clientY <= sRect.top + 135;
              if (el.capsule) {
                el.capsule.setAttribute('data-drop-hover', nearTopLip ? 'true' : 'false');
              }
            }
          });

          const endPointerDrag = (ev) => {
            if (!state.pointerDrag || state.pointerDrag.fileId !== file.id) return;
            card.classList.remove('dragging');
            const sRect = el.monitorScreen ? el.monitorScreen.getBoundingClientRect() : null;
            const droppedNearTop =
              state.pointerDrag.moved && sRect && ev.clientY <= sRect.top + 150;
            state.pointerDrag = null;
            if (el.capsule) el.capsule.removeAttribute('data-drop-hover');
            if (droppedNearTop) {
              captureFileIntoDropZone(file.id);
            }
          };

          card.addEventListener('pointerup', endPointerDrag);
          card.addEventListener('pointercancel', endPointerDrag);
        }

        el.desktopFiles.appendChild(card);
      });
    }

    // Populate 1:1 `DropShelfCard` items inside expanded Drop Zone
    if (el.droppedItems) {
      clearNode(el.droppedItems);
      state.droppedIds.forEach((fid) => {
        const meta = SAMPLE_FILES.find((f) => f.id === fid);
        if (!meta) return;

        const shelfCard = document.createElement('div');
        shelfCard.className = 'casa-drop-card';
        shelfCard.setAttribute('draggable', 'true');
        shelfCard.setAttribute('title', 'Drag back out to desktop or click Return');
        shelfCard.addEventListener('dragstart', (ev) => {
          if (ev.dataTransfer) {
            ev.dataTransfer.setData('text/plain', `dropzone-out:${fid}`);
            ev.dataTransfer.effectAllowed = 'copy';
          }
          shelfCard.classList.add('dragging');
        });
        shelfCard.addEventListener('dragend', () => {
          shelfCard.classList.remove('dragging');
        });

        const top = document.createElement('div');
        top.className = 'casa-drop-card-top';
        const iconTile = document.createElement('div');
        iconTile.className =
          meta.kind === 'link'
            ? 'casa-drop-icon-tile is-link'
            : meta.kind === 'text'
            ? 'casa-drop-icon-tile is-text'
            : 'casa-drop-icon-tile';
        iconTile.textContent = meta.ext;
        const info = document.createElement('div');
        info.style.minWidth = '0';
        const nameEl = document.createElement('div');
        nameEl.className = 'casa-drop-name';
        nameEl.textContent = meta.name;
        const subEl = document.createElement('div');
        subEl.className = 'casa-drop-meta';
        subEl.textContent = meta.meta;
        info.appendChild(nameEl);
        info.appendChild(subEl);
        top.appendChild(iconTile);
        top.appendChild(info);

        const bot = document.createElement('div');
        bot.className = 'casa-drop-card-bot';
        const hint = document.createElement('span');
        hint.textContent =
          meta.kind === 'folder'
            ? 'Folder'
            : meta.kind === 'link'
            ? 'Link'
            : meta.kind === 'text'
            ? 'Text'
            : 'Parked';

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'casa-dz-pill-btn compact';
        copyBtn.textContent = 'Copy';

        const copyMetaText = (ev) => {
          ev.stopPropagation();
          const copyText = meta.url || meta.snippet || meta.name;
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(copyText).catch(() => {});
          }
          copyBtn.textContent = 'Tersalin';
          window.setTimeout(() => {
            if (copyBtn.isConnected) copyBtn.textContent = 'Copy';
          }, 1100);
        };

        if (meta.kind === 'link' || meta.kind === 'text') {
          top.style.cursor = 'pointer';
          top.addEventListener('click', copyMetaText);
        }

        const actionsWrap = document.createElement('div');
        actionsWrap.className = 'casa-drop-actions';

        copyBtn.addEventListener('click', copyMetaText);

        const restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'casa-dz-pill-btn compact';
        restoreBtn.textContent = 'Return';
        restoreBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          state.droppedIds = state.droppedIds.filter((id) => id !== fid);
          state.lastReturnedDropId = fid;
          if (state.dropzoneUndoTimerId) {
            window.clearTimeout(state.dropzoneUndoTimerId);
          }
          state.dropzoneUndoTimerId = window.setTimeout(() => {
            state.dropzoneUndoTimerId = null;
            state.lastReturnedDropId = null;
            syncUI();
          }, 4000);
          syncUI();
        });

        actionsWrap.appendChild(copyBtn);
        actionsWrap.appendChild(restoreBtn);
        bot.appendChild(hint);
        bot.appendChild(actionsWrap);

        shelfCard.appendChild(top);
        shelfCard.appendChild(bot);
        el.droppedItems.appendChild(shelfCard);
      });
    }

    if (el.dropzonePrompt) {
      el.dropzonePrompt.hidden = state.droppedIds.length > 0;
    }
    if (el.dropzoneCount) {
      el.dropzoneCount.textContent =
        state.droppedIds.length === 0
          ? 'Drop Zone Shelf'
          : `${state.droppedIds.length} ${state.droppedIds.length === 1 ? 'item parked' : 'items parked'}`;
    }
    if (el.m6DropBadge) {
      el.m6DropBadge.hidden = state.droppedIds.length === 0;
      el.m6DropBadge.textContent = String(state.droppedIds.length);
    }
    if (el.dropzoneUndoBtn) {
      el.dropzoneUndoBtn.hidden = !state.lastReturnedDropId;
    }
    if (el.copyBackBtn) {
      el.copyBackBtn.hidden = state.droppedIds.length === 0;
    }
    if (el.dropzoneConnectPod) {
      el.dropzoneConnectPod.hidden = !state.connectHpOpen;
    }
    if (el.dropzoneConnectBtn) {
      el.dropzoneConnectBtn.classList.toggle('primary', state.connectHpOpen);
    }
    if (el.dzConnectStatus) {
      el.dzConnectStatus.textContent = state.connectHpConnected ? 'Terhubung' : 'Menunggu Scan';
    }
    if (el.dzConnectUrl) {
      el.dzConnectUrl.textContent =
        state.connectHpIface === 'hotspot'
          ? 'http://192.168.137.1:54820'
          : 'http://192.168.1.12:54820';
    }
  }

  function openDropZoneTarget(expand) {
    if (expand) {
      state.expandedTab = 'dropzone';
      state.capsuleState = 'expanded';
      if (el.capsule) el.capsule.setAttribute('data-drop-hover', 'true');
      syncCapsuleUI();
    }
  }

  function captureFileIntoDropZone(fileId) {
    if (!fileId) return;
    if (!state.droppedIds.includes(fileId)) {
      state.droppedIds.push(fileId);
      state.dropEyePopUntil = Date.now() + 340;
    }
    state.mode = 'dropzone';
    state.expandedTab = 'dropzone';
    state.capsuleState = 'expanded';
    syncUI();
  }

  function pasteSampleIntoDropZone() {
    const preferred =
      SAMPLE_FILES.find((f) => f.kind !== 'file' && !state.droppedIds.includes(f.id)) ||
      SAMPLE_FILES.find((f) => !state.droppedIds.includes(f.id)) ||
      SAMPLE_FILES[1];
    if (preferred) {
      captureFileIntoDropZone(preferred.id);
    }
  }

  function copyDropZoneBackToDesktop() {
    state.droppedIds = [];
    if (el.capsule) el.capsule.removeAttribute('data-drop-hover');
    state.capsuleState = 'idle';
    syncUI();
    showHudChip('volume', 'Copied Back', 'Desktop', false);
  }

  function resolveActiveExpression() {
    if (state.prayerAlertActive) return 'prayer';
    if (state.reminderT0Active && state.calendarEnabled) return 'reminder_t0';
    if (state.mode === 'lyrics') return 'music';
    if (state.mode === 'todo') return state.dualIdleActive ? 'dual_active' : 'focus';
    if (state.droppedIds.length > 0) return 'drop_zone';
    return 'idle';
  }

  function resolveMode6Variant() {
    if (state.expandedTab === 'ibadah') {
      return state.ibadahEnabled ? 'ibadah' : 'control';
    }
    if (state.expandedTab === 'calc') {
      return state.calcEnabled ? 'calc' : 'control';
    }
    if (state.expandedTab === 'calendar') {
      return state.calendarEnabled ? 'calendar' : 'control';
    }
    if (
      state.expandedTab === 'music' ||
      state.expandedTab === 'todo' ||
      state.expandedTab === 'control' ||
      state.expandedTab === 'dropzone'
    ) {
      return state.expandedTab;
    }
    if (state.mode === 'lyrics') return 'music';
    if (state.mode === 'todo') return 'todo';
    if (state.mode === 'ibadah' && state.ibadahEnabled) return 'ibadah';
    if (state.mode === 'hud' || state.mode === 'resting' || state.mode === 'ibadah') return 'control';
    return 'dropzone';
  }

  function syncCapsuleUI() {
    const now = new Date();
    const timeText = formatClockHHMM(now);
    const dateText = formatDateShort(now);
    const track = getActiveTrack();
    const activeLyric = track.lyrics[state.lyricIndex] || track.lyrics[0];
    const activeExpr = resolveActiveExpression();
    const isExpanded = state.capsuleState === 'expanded';
    const variant = resolveMode6Variant();

    renderCompanionAvatar(el.eyes, activeExpr);
    renderCompanionAvatar(el.m6Eyes, activeExpr);
    renderCompactRestingLeftEye(el.restingLeftEye, state.droppedIds.length > 0);
    renderCompanionAvatar(el.prayerEyes, 'prayer');
    renderCompanionAvatar(el.expandedPrayerEyes, 'prayer');
    renderCompanionAvatar(el.reminderEyes, 'reminder_t0');
    renderCompanionAvatar(el.expandedReminderEyes, 'reminder_t0');

    const popDropEye = state.droppedIds.length > 0 && Date.now() < state.dropEyePopUntil;
    [el.restingLeftEye, el.eyes, el.m6Eyes].forEach((node) => {
      if (node) node.classList.toggle('casa-eye-pop', popDropEye);
    });

    if (el.monitor) {
      el.monitor.setAttribute('data-capsule-open', isExpanded ? 'true' : 'false');
    }

    const showExpandedPrayerBanner = isExpanded && state.prayerAlertActive;
    const showExpandedReminderBanner =
      isExpanded &&
      !state.prayerAlertActive &&
      state.reminderT0Active &&
      state.calendarEnabled &&
      variant !== 'calendar';

    if (el.capsule) {
      el.capsule.setAttribute('data-state', isExpanded ? 'expanded' : 'idle');
      el.capsule.setAttribute('data-variant', variant);
      el.capsule.setAttribute('data-five-tabs', state.ibadahEnabled ? 'true' : 'false');
      el.capsule.setAttribute('data-prayer-alert', state.prayerAlertActive ? 'true' : 'false');
      el.capsule.setAttribute(
        'data-reminder-alert',
        state.reminderT0Active && state.calendarEnabled && !state.prayerAlertActive ? 'true' : 'false'
      );
      el.capsule.setAttribute(
        'data-has-prayer-banner',
        showExpandedPrayerBanner ? 'true' : 'false'
      );
      el.capsule.setAttribute(
        'data-has-reminder-banner',
        showExpandedReminderBanner ? 'true' : 'false'
      );
    }

    const ccNavModules = [
      { key: 'music', label: 'Musik', enabled: true, tabEl: el.m6MusicTab, btnEl: el.ccToggleMusic },
      { key: 'focus', label: 'Fokus', enabled: true, tabEl: el.m6FocusTab, btnEl: el.ccToggleFocus },
      { key: 'dropZone', label: 'Drop Zone', enabled: true, tabEl: el.m6DropzoneTab, btnEl: el.ccToggleDropzone },
      { key: 'ibadah', label: 'Ibadah', enabled: state.ibadahEnabled, tabEl: el.m6IbadahTab, btnEl: el.ccToggleIbadah },
      { key: 'calculator', label: 'Kalkulator', enabled: state.calcEnabled, tabEl: el.m6CalcTab, btnEl: el.ccToggleCalc },
      { key: 'calendar', label: 'Jadwal', enabled: state.calendarEnabled, tabEl: el.m6CalendarTab, btnEl: el.ccToggleCalendar },
    ];
    const activeCcModules = ccNavModules.filter((m) => m.enabled);
    const modPageSize = 3;
    const totalModPages = Math.max(1, Math.ceil(activeCcModules.length / modPageSize));
    if (state.ccModPage > totalModPages - 1) {
      state.ccModPage = Math.max(0, totalModPages - 1);
    }
    const needsModPagination = activeCcModules.length > modPageSize;
    const visibleSliceKeys = new Set(
      (needsModPagination
        ? activeCcModules.slice(state.ccModPage * modPageSize, state.ccModPage * modPageSize + modPageSize)
        : activeCcModules
      ).map((m) => m.key)
    );

    if (el.ccModBar) {
      el.ccModBar.hidden = activeCcModules.length === 0;
    }
    if (el.ccModPrev) {
      el.ccModPrev.hidden = !needsModPagination;
      el.ccModPrev.disabled = state.ccModPage <= 0;
    }
    if (el.ccModNext) {
      el.ccModNext.hidden = !needsModPagination;
      el.ccModNext.disabled = state.ccModPage >= totalModPages - 1;
    }

    ccNavModules.forEach((mod) => {
      if (!mod.enabled && state.hiddenNavModules[mod.key]) {
        delete state.hiddenNavModules[mod.key];
      }
      const isShownInNav = mod.enabled && !state.hiddenNavModules[mod.key];
      if (mod.tabEl) {
        mod.tabEl.hidden = !isShownInNav;
      }
      if (mod.btnEl) {
        mod.btnEl.hidden = !visibleSliceKeys.has(mod.key);
        mod.btnEl.classList.toggle('active', isShownInNav);
        mod.btnEl.setAttribute('aria-pressed', isShownInNav ? 'true' : 'false');
        mod.btnEl.title = isShownInNav
          ? `${mod.label}: Tampil di bar atas (klik untuk sembunyikan)`
          : `${mod.label}: Disembunyikan dari bar atas (klik untuk tampilkan)`;
      }
    });
    if (el.ccWifiDrawer) {
      el.ccWifiDrawer.hidden = !state.wifiDrawerOpen || variant !== 'control';
    }
    if (el.ccPortalBar) {
      el.ccPortalBar.hidden = !state.wifiPortalActive;
    }
    if (el.ccWifiSub) {
      el.ccWifiSub.textContent = state.wifiPortalActive
        ? `${state.wifiConnectedSsid} · Login`
        : state.wifiConnectedSsid;
    }
    if (el.expandedPrayerBanner) {
      el.expandedPrayerBanner.hidden = !showExpandedPrayerBanner;
    }
    if (el.expandedReminderBanner) {
      el.expandedReminderBanner.hidden = !showExpandedReminderBanner;
    }
    if (el.expandedReminderLabel) {
      el.expandedReminderLabel.textContent = state.reminderAlertTitle;
    }
    if (el.expandedReminderTime) {
      el.expandedReminderTime.textContent = state.reminderAlertTime;
    }
    if (el.reminderAlertTitle) {
      el.reminderAlertTitle.textContent = state.reminderAlertTitle;
    }
    if (el.reminderAlertTime) {
      el.reminderAlertTime.textContent = state.reminderAlertTime;
    }

    if (el.idleLayer) el.idleLayer.hidden = isExpanded;
    if (el.expandedLayer) el.expandedLayer.hidden = !isExpanded;

    // Perimeter Open U-Shape Stroke (Prayer T-0 full breathing perimeter OR Focus Timer progress)
    const showPrayerPerimeter = !isExpanded && state.prayerAlertActive;
    const showFocusPerimeter = !isExpanded && !state.prayerAlertActive && state.mode === 'todo';
    const showPerimeter = showPrayerPerimeter || showFocusPerimeter;
    if (el.perimeterSvg) {
      el.perimeterSvg.hidden = !showPerimeter;
      el.perimeterSvg.setAttribute(
        'data-perimeter-mode',
        showPrayerPerimeter ? 'prayer' : 'focus'
      );
    }
    if (el.perimeterPath) {
      if (showPrayerPerimeter) {
        el.perimeterPath.style.strokeDashoffset = '0';
      } else {
        const done = state.todos.filter((t) => t.done).length;
        const pct = Math.round((done / Math.max(1, state.todos.length)) * 100);
        el.perimeterPath.style.strokeDashoffset = String(Math.max(5, 100 - pct));
      }
    }

    // Idle Layers (Prayer T-0 > Reminder T-0 > Compact × ♥ > HUD > Wide Feature Idle Bar)
    const showPrayerPill = !isExpanded && state.prayerAlertActive;
    const showReminderPill =
      !isExpanded && !showPrayerPill && state.reminderT0Active && state.calendarEnabled;
    const showCompactEyesOnly =
      !isExpanded &&
      !showPrayerPill &&
      !showReminderPill &&
      !state.hudKind &&
      (state.mode === 'resting' || state.mode === 'ibadah');
    const showHud = !isExpanded && !showPrayerPill && !showReminderPill && Boolean(state.hudKind);
    const showActivePill =
      !isExpanded && !showPrayerPill && !showReminderPill && !showCompactEyesOnly && !showHud;

    if (el.prayerPill) el.prayerPill.hidden = !showPrayerPill;
    if (el.reminderPill) el.reminderPill.hidden = !showReminderPill;
    if (el.restingPill) {
      el.restingPill.hidden = !showCompactEyesOnly;
      el.restingPill.setAttribute('data-sleep', state.isRestingSleep ? 'true' : 'false');
    }
    const showHeadsUpReminder =
      state.calendarEnabled &&
      state.reminderH15Active &&
      !state.prayerAlertActive &&
      !state.reminderT0Active &&
      !state.hudKind;
    if (el.reminderSatPill) {
      const showSat = !isExpanded && showHeadsUpReminder && !state.isRestingSleep;
      el.reminderSatPill.hidden = !showSat;
      if (showSat) {
        if (el.reminderSatMins) el.reminderSatMins.textContent = `${state.reminderH15Minutes}m`;
        if (el.reminderSatTitle) el.reminderSatTitle.textContent = state.reminderH15Title;
      }
    }
    if (el.m6ReminderChip) {
      const showHeaderChip =
        isExpanded &&
        variant !== 'calendar' &&
        state.calendarEnabled &&
        state.reminderH15Active &&
        !state.prayerAlertActive &&
        !state.reminderT0Active;
      el.m6ReminderChip.hidden = !showHeaderChip;
      if (showHeaderChip && el.m6ReminderChipText) {
        el.m6ReminderChipText.textContent = `${state.reminderH15Minutes}m`;
      }
    }
    if (el.hudPill) el.hudPill.hidden = !showHud;
    if (el.activePill) el.activePill.hidden = !showActivePill;

    if (showHud) {
      if (el.hudLabel) el.hudLabel.textContent = state.hudLabel;
      if (el.hudDetail) el.hudDetail.textContent = state.hudDetail;
      if (el.hudBarFill) {
        if (state.hudKind === 'volume') {
          el.hudBarFill.style.width = `${state.volume}%`;
        } else if (state.hudKind === 'brightness') {
          el.hudBarFill.style.width = `${state.brightness}%`;
        }
      }
    }

    // Active Pill segments matching IdlePillView.tsx modes 2-5
    if (el.standbySegment) {
      el.standbySegment.hidden = state.mode === 'lyrics' || state.mode === 'todo';
    }
    if (el.title) el.title.textContent = timeText;
    if (el.date) el.date.textContent = dateText;

    const showMusicInPill =
      state.mode === 'lyrics' || (state.mode === 'todo' && state.dualIdleActive);
    if (el.musicSegment) {
      el.musicSegment.hidden = !showMusicInPill;
    }
    if (el.pillTrackWrap) {
      el.pillTrackWrap.hidden = state.mode === 'lyrics' && state.idleLyricMinimized;
    }
    if (el.pillSong) el.pillSong.textContent = track.title;
    if (el.pillArtist) el.pillArtist.textContent = track.artist;

    if (el.miniLyricPill) {
      const showLyricStrip = state.mode === 'lyrics' && state.idleLyricMinimized;
      el.miniLyricPill.hidden = !showLyricStrip;
      if (showLyricStrip) {
        el.miniLyricPill.textContent = activeLyric;
      }
    }
    if (el.eqGlyph) {
      el.eqGlyph.classList.toggle('paused', !state.musicPlaying);
    }

    const showTimerInPill = state.mode === 'todo';
    if (el.midDivider) {
      el.midDivider.hidden = !(showMusicInPill && showTimerInPill);
    }
    if (el.timerSegment) {
      el.timerSegment.hidden = !showTimerInPill;
    }
    if (el.focusTaskLabel) {
      const firstOpen = state.todos.find((t) => !t.done);
      el.focusTaskLabel.textContent = firstOpen ? firstOpen.text : 'Focus Complete';
    }
    if (el.focusTimerClock) {
      el.focusTimerClock.textContent = formatMMSS(state.focusSeconds);
    }

    const hideBatteryInMinimal =
      state.mode === 'lyrics' || state.mode === 'todo';
    if (el.rightDivider) el.rightDivider.hidden = hideBatteryInMinimal;
    if (el.batteryBadge) el.batteryBadge.hidden = hideBatteryInMinimal;

    // Mode 6 Header Active Pill
    el.m6TabButtons.forEach((btn) => {
      const tab = btn.getAttribute('data-m6-tab');
      const isMatch =
        (tab === 'music' && variant === 'music') ||
        (tab === 'todo' && variant === 'todo') ||
        (tab === 'hud' && variant === 'control') ||
        (tab === 'ibadah' && variant === 'ibadah') ||
        (tab === 'calc' && variant === 'calc') ||
        (tab === 'calendar' && variant === 'calendar') ||
        (tab === 'dropzone' && variant === 'dropzone');
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    // Expanded Mode 6 Body Subviews
    if (el.expMusic) el.expMusic.hidden = variant !== 'music';
    if (el.expFocus) el.expFocus.hidden = variant !== 'todo';
    if (el.expControl) el.expControl.hidden = variant !== 'control';
    if (el.expDropzone) el.expDropzone.hidden = variant !== 'dropzone';
    if (el.expIbadah) el.expIbadah.hidden = variant !== 'ibadah';
    if (el.expCalc) el.expCalc.hidden = variant !== 'calc';
    if (el.expCalendar) el.expCalendar.hidden = variant !== 'calendar';

    if (el.ibadahCountdown) {
      const sec = Math.max(0, state.prayerCountdownSeconds);
      const hh = String(Math.floor(sec / 3600)).padStart(2, '0');
      const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
      const ss = String(sec % 60).padStart(2, '0');
      el.ibadahCountdown.textContent = `-${hh}:${mm}:${ss}`;
    }
    syncIbadahShowcasePhase();

    // Mode 6 Music Player Metadata
    if (el.expAudioLabel) el.expAudioLabel.textContent = state.audioOutputLabel;
    if (el.expRepeatBtn) {
      el.expRepeatBtn.setAttribute('aria-pressed', state.repeatMode !== 'off' ? 'true' : 'false');
      el.expRepeatBtn.title =
        state.repeatMode === 'one'
          ? 'Repeat: One'
          : state.repeatMode === 'all'
          ? 'Repeat: All'
          : 'Repeat: Off (Smart Queue)';
    }
    if (el.expRepeatLabel) {
      el.expRepeatLabel.textContent =
        state.repeatMode === 'one' ? '1' : state.repeatMode === 'all' ? 'All' : 'Off';
    }
    if (el.expTrackTitle) el.expTrackTitle.textContent = track.title;
    if (el.expTrackArtist) el.expTrackArtist.textContent = track.artist;
    if (el.scrubElapsed) el.scrubElapsed.textContent = track.elapsed;
    if (el.scrubTotal) el.scrubTotal.textContent = track.duration;
    if (el.scrubFill) el.scrubFill.style.width = `${track.progressPct}%`;
    if (el.expPlayBtn) el.expPlayBtn.textContent = state.musicPlaying ? 'Pause' : 'Play';
    if (el.musicSubPlayer) el.musicSubPlayer.hidden = state.musicSubTab !== 'player';
    if (el.musicSubPlaylists) el.musicSubPlaylists.hidden = state.musicSubTab !== 'playlists';
    if (el.expQueuePopout) el.expQueuePopout.hidden = !state.isQueuePopoutOpen;
    if (el.expQueueToggle) {
      el.expQueueToggle.classList.toggle('active', state.isQueuePopoutOpen);
    }
    if (el.expLyricsToggle) {
      el.expLyricsToggle.classList.toggle('active', state.isLyricsOpen);
    }
    if (el.expLyricsPane) {
      el.expLyricsPane.style.opacity = state.isLyricsOpen ? '1' : '0.35';
    }
    el.musicSubButtons.forEach((b) => {
      b.setAttribute(
        'aria-pressed',
        b.getAttribute('data-music-sub') === state.musicSubTab ? 'true' : 'false'
      );
    });

    if (el.sceneLyricMinimizeBtn) {
      el.sceneLyricMinimizeBtn.textContent = state.idleLyricMinimized
        ? 'Restore Expanded'
        : 'Idle Lyric Minimize';
    }

    // Mode 6 Focus & Control Center values
    if (el.expTimerDigits) el.expTimerDigits.textContent = formatMMSS(state.focusSeconds);
    if (el.expFocusEnds) el.expFocusEnds.textContent = `ends ${timeText}`;
    if (el.focusTimerIco) {
      el.focusTimerIco.classList.toggle('running', state.focusTimerRunning);
      el.focusTimerIco.classList.toggle('paused', !state.focusTimerRunning);
    }
    if (el.expTimerBtn) {
      el.expTimerBtn.textContent = state.focusTimerRunning ? 'Pause' : 'Start';
    }
    if (el.ccVolSlider) el.ccVolSlider.value = String(state.volume);
    if (el.ccVolVal) el.ccVolVal.textContent = `${state.volume}%`;
    if (el.ccBrightSlider) el.ccBrightSlider.value = String(state.brightness);
    if (el.ccBrightVal) el.ccBrightVal.textContent = `${state.brightness}%`;
  }

  function applyMonitorBrightness() {
    const clamped = Math.max(15, Math.min(100, Number(state.brightness) || 85));
    state.brightness = clamped;
    const factor = (0.20 + 0.80 * (clamped / 100)).toFixed(3);
    if (el.monitorDesktop) {
      el.monitorDesktop.style.filter = `brightness(${factor})`;
    }
    if (el.brightnessSlider) el.brightnessSlider.value = String(clamped);
    if (el.brightnessPct) el.brightnessPct.textContent = `${clamped}%`;
    if (el.ccBrightSlider) el.ccBrightSlider.value = String(clamped);
    if (el.ccBrightVal) el.ccBrightVal.textContent = `${clamped}%`;
  }

  function syncDesktopScenes() {
    if (el.monitor) {
      el.monitor.setAttribute('data-mode', state.mode);
    }

    if (el.sceneResting) el.sceneResting.hidden = state.mode !== 'resting';
    if (el.sceneLyrics) el.sceneLyrics.hidden = state.mode !== 'lyrics';
    if (el.sceneTodo) el.sceneTodo.hidden = state.mode !== 'todo';
    if (el.sceneHud) el.sceneHud.hidden = state.mode !== 'hud';
    if (el.sceneDropzone) el.sceneDropzone.hidden = state.mode !== 'dropzone';
    if (el.sceneIbadah) el.sceneIbadah.hidden = state.mode !== 'ibadah';

    if (el.ibadahStatusTag) {
      el.ibadahStatusTag.textContent = state.ibadahEnabled
        ? 'Tab Ibadah Aktif (5 Tab)'
        : 'Tab Ibadah Nonaktif (4 Tab)';
    }

    el.modeButtons.forEach((btn) => {
      btn.setAttribute(
        'aria-pressed',
        btn.getAttribute('data-vm-mode') === state.mode ? 'true' : 'false'
      );
    });

    if (el.desktopTime) el.desktopTime.textContent = formatClockHHMM();
    if (el.clockStatus) {
      el.clockStatus.textContent = state.isRestingSleep
        ? 'Kapsul kompak × ♥ tertidur redup di bezel atas — hover, klik, atau Alt + Space untuk membangunkan'
        : state.capsuleState === 'expanded'
        ? 'Mode 6 Expanded terbuka — klik ikon Chevron atas atau tekan Alt + Space untuk kembali ke kompak × ♥'
        : 'Kapsul kompak × ♥ aktif — tidurkan, bangunkan, atau klik kapsul untuk memekarkan Mode 6';
    }
    if (el.hudReadout) {
      el.hudReadout.textContent = `Bright ${state.brightness}% · Vol ${state.volume}% · ${state.audioOutputLabel}`;
    }
    if (el.volumeSlider) el.volumeSlider.value = String(state.volume);
    if (el.volumePct) {
      el.volumePct.textContent = `${state.volume}%`;
    }
    applyMonitorBrightness();
  }

  function syncUI() {
    syncDesktopScenes();
    renderLyricsAndQueue();
    renderTodos();
    renderDropzoneCards();
    syncCapsuleUI();
  }

  function switchMode(nextMode) {
    clearIntroTimers();
    if (el.introOverlay) el.introOverlay.hidden = true;
    if (el.monitor) el.monitor.setAttribute('data-intro-phase', 'ready');

    state.mode = nextMode;
    state.isRestingSleep = false;
    state.idleLyricMinimized = false;

    if (nextMode === 'resting') {
      state.expandedTab = 'control';
      state.capsuleState = 'idle';
    } else if (nextMode === 'lyrics') {
      state.expandedTab = 'music';
      state.capsuleState = 'expanded';
      state.musicSubTab = 'player';
    } else if (nextMode === 'todo') {
      state.expandedTab = 'todo';
      state.capsuleState = 'expanded';
    } else if (nextMode === 'hud') {
      state.expandedTab = 'control';
      state.capsuleState = 'idle';
      showHudChip('volume', 'Volume', `${state.volume}%`, true);
    } else if (nextMode === 'dropzone') {
      state.expandedTab = 'dropzone';
      state.capsuleState = 'expanded';
    } else if (nextMode === 'ibadah') {
      state.ibadahEnabled = true;
      state.expandedTab = 'ibadah';
      state.prayerAlertActive = false;
      state.capsuleState = 'expanded';
    }
    syncUI();
  }

  /**
   * Clean Path Routing Without Hash (`#`)
   * Supports pushState on nav click, logo reset to /casa-app/, popstate, ScrollSpy replaceState, and 404.html restoration.
   */
  function initCleanNavigation() {
    const ROUTE_BASE = '/casa-app/';
    const ROUTE_MAP = {
      top: { elementId: 'top', slug: '' },
      playground: { elementId: 'playground', slug: 'playground' },
      architecture: { elementId: 'architecture', slug: 'arsitektur' },
      arsitektur: { elementId: 'architecture', slug: 'arsitektur' },
      download: { elementId: 'download', slug: 'unduh' },
      unduh: { elementId: 'download', slug: 'unduh' },
      feedback: { elementId: 'feedback', slug: 'feedback' },
      discussions: { elementId: 'feedback', slug: 'feedback' },
    };

    const buildRouteUrl = (slug) => (slug ? `${ROUTE_BASE}${slug}` : ROUTE_BASE);

    const setActiveNavRoute = (slug) => {
      el.headerNavLinks.forEach((link) => {
        const target = link.getAttribute('data-route') || '';
        if (slug && target === slug) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const scrollToTargetId = (elementId, smooth = true) => {
      state.programmaticScrollUntil = Date.now() + 950;
      const behavior = smooth ? 'smooth' : 'auto';
      if (elementId === 'top') {
        window.scrollTo({ top: 0, behavior });
        return;
      }
      const targetEl = document.getElementById(elementId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior, block: 'start' });
      }
    };

    const resolveFromPath = (pathname) => {
      const normalized = String(pathname || '')
        .replace(/^\/casa-app\/?/i, '/')
        .replace(/^\/+|\/+$/g, '')
        .toLowerCase();
      if (!normalized || normalized === 'index.html') return ROUTE_MAP.top;
      return ROUTE_MAP[normalized] || null;
    };

    // 1. Check 404.html sessionStorage handoff or legacy hash URL on initial load
    let initialRoute = null;
    try {
      const pending = window.sessionStorage.getItem('casa_pending_route');
      if (pending) {
        window.sessionStorage.removeItem('casa_pending_route');
        initialRoute = ROUTE_MAP[pending.toLowerCase()] || null;
      }
    } catch (_err) {}

    if (!initialRoute && window.location.hash) {
      const hashKey = window.location.hash.replace(/^#/, '').toLowerCase();
      initialRoute = ROUTE_MAP[hashKey] || ROUTE_MAP.top;
    }

    if (!initialRoute) {
      initialRoute = resolveFromPath(window.location.pathname);
    }

    if (initialRoute && initialRoute.slug) {
      const cleanUrl = buildRouteUrl(initialRoute.slug);
      window.history.replaceState({ route: initialRoute.slug }, '', cleanUrl);
      setActiveNavRoute(initialRoute.slug);
      window.requestAnimationFrame(() => {
        scrollToTargetId(initialRoute.elementId, true);
      });
    } else if (window.location.hash) {
      window.history.replaceState({ route: '' }, '', buildRouteUrl(''));
      setActiveNavRoute('');
    }

    // 2. Smooth Scroll + pushState on Nav & Brand Clicks
    const navLinks = Array.from(document.querySelectorAll('a[data-scroll-target], a[href^="#"]'));
    navLinks.forEach((link) => {
      link.addEventListener('click', (ev) => {
        const href = link.getAttribute('href') || '';
        const attrRoute = link.getAttribute('data-route');
        const targetId =
          link.getAttribute('data-scroll-target') || href.replace(/^#/, '');
        const key = (attrRoute !== null && attrRoute !== '' ? attrRoute : targetId).toLowerCase();
        const mapped = ROUTE_MAP[key] || ROUTE_MAP[targetId] || ROUTE_MAP.top;

        ev.preventDefault();
        scrollToTargetId(mapped.elementId, true);

        const nextUrl = buildRouteUrl(mapped.slug);
        if (window.location.pathname !== nextUrl || window.location.hash) {
          window.history.pushState({ route: mapped.slug }, '', nextUrl);
        }
        setActiveNavRoute(mapped.slug);
      });
    });

    // 3. Browser Back / Forward (`popstate`)
    window.addEventListener('popstate', (ev) => {
      const stateRoute =
        ev.state && typeof ev.state.route === 'string'
          ? ROUTE_MAP[ev.state.route || 'top']
          : null;
      const mapped = stateRoute || resolveFromPath(window.location.pathname) || ROUTE_MAP.top;
      setActiveNavRoute(mapped.slug);
      scrollToTargetId(mapped.elementId, true);
    });

    // 4. Scroll-Sync (`replaceState`, respects programmatic scroll lock)
    const sectionOrder = [
      { id: 'playground', slug: 'playground' },
      { id: 'architecture', slug: 'arsitektur' },
      { id: 'download', slug: 'unduh' },
      { id: 'feedback', slug: 'feedback' },
    ];
    let lastObservedSlug = initialRoute ? initialRoute.slug : '';

    if ('IntersectionObserver' in window) {
      const sectionEls = sectionOrder
        .map((item) => ({ ...item, node: document.getElementById(item.id) }))
        .filter((item) => Boolean(item.node));

      const ratios = new Map();
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          if (Date.now() < state.programmaticScrollUntil) return;

          if (window.scrollY < 100 && lastObservedSlug !== '') {
            lastObservedSlug = '';
            setActiveNavRoute('');
            if (window.location.pathname.startsWith(ROUTE_BASE)) {
              window.history.replaceState({ route: '' }, '', buildRouteUrl(''));
            }
            return;
          }

          let best = null;
          sectionEls.forEach((sec) => {
            const ratio = ratios.get(sec.id) || 0;
            if (ratio >= 0.35 && (!best || ratio > best.ratio)) {
              best = { ...sec, ratio };
            }
          });
          if (best && best.slug !== lastObservedSlug) {
            lastObservedSlug = best.slug;
            setActiveNavRoute(best.slug);
            window.history.replaceState(
              { route: best.slug },
              '',
              buildRouteUrl(best.slug)
            );
          }
        },
        { threshold: [0.35, 0.55, 0.75] }
      );
      sectionEls.forEach((sec) => spy.observe(sec.node));
    }

    let scrollTickPending = false;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollTickPending) return;
        scrollTickPending = true;
        window.requestAnimationFrame(() => {
          scrollTickPending = false;
          if (Date.now() < state.programmaticScrollUntil) return;
          if (window.scrollY < 80 && window.location.pathname.startsWith(ROUTE_BASE)) {
            if (window.location.pathname !== ROUTE_BASE) {
              lastObservedSlug = '';
              setActiveNavRoute('');
              window.history.replaceState({ route: '' }, '', buildRouteUrl(''));
            }
          }
        });
      },
      { passive: true }
    );
  }

  // Safe zero-eval recursive-descent math parser for Web Showcase Quick Calculator (v2.4.0)
  function evalShowcaseMath(raw) {
    const src = String(raw || '')
      .replace(/[×✕]/g, '*')
      .replace(/[÷]/g, '/')
      .replace(/[−–—]/g, '-')
      .replace(/,/g, '')
      .trim();
    if (!src) return { ok: false, error: 'Masukkan ekspresi' };
    if (src.length > 128) return { ok: false, error: 'Ekspresi terlalu panjang' };
    const tokens = [];
    let i = 0;
    while (i < src.length) {
      const c = src[i];
      if (c === ' ' || c === '\t') {
        i++;
        continue;
      }
      if ((c >= '0' && c <= '9') || c === '.') {
        const start = i;
        let dots = 0;
        while (i < src.length && ((src[i] >= '0' && src[i] <= '9') || src[i] === '.')) {
          if (src[i] === '.') dots++;
          i++;
        }
        if (dots > 1 || src.slice(start, i) === '.') return { ok: false, error: 'Angka tidak valid' };
        tokens.push({ kind: 'num', val: Number(src.slice(start, i)) });
        continue;
      }
      const map = { '+': 'plus', '-': 'minus', '*': 'mul', x: 'mul', X: 'mul', '/': 'div', '^': 'pow', '%': 'pct', '(': 'lp', ')': 'rp' };
      if (!map[c]) return { ok: false, error: `Token tidak valid: ${c}` };
      if (c === '(' && tokens.length) {
        const prev = tokens[tokens.length - 1].kind;
        if (prev === 'num' || prev === 'rp' || prev === 'pct') tokens.push({ kind: 'mul' });
      }
      tokens.push({ kind: map[c] });
      i++;
    }
    let pos = 0;
    const peek = () => tokens[pos];
    const next = () => tokens[pos++];
    function parseAdd(depth) {
      if (depth > 32) throw new Error('Terlalu dalam');
      let left = parseMul(depth).val;
      while (peek() && (peek().kind === 'plus' || peek().kind === 'minus')) {
        const op = next().kind;
        const r = parseMul(depth);
        const rhs = r.isBarePct ? (left * r.pctBase) / 100 : r.val;
        left = op === 'plus' ? left + rhs : left - rhs;
      }
      return left;
    }
    function parseMul(depth) {
      const first = parseUnary(depth);
      let val = first.val;
      let comb = false;
      while (peek() && (peek().kind === 'mul' || peek().kind === 'div')) {
        comb = true;
        const op = next().kind;
        const r = parseUnary(depth);
        if (op === 'mul') val *= r.val;
        else {
          if (r.val === 0) throw new Error('Pembagian dengan nol');
          val /= r.val;
        }
      }
      return comb ? { val, isBarePct: false } : first;
    }
    function parseUnary(depth) {
      if (depth > 32) throw new Error('Terlalu dalam');
      if (peek() && (peek().kind === 'plus' || peek().kind === 'minus')) {
        const op = next().kind;
        const inner = parseUnary(depth + 1);
        return {
          val: op === 'minus' ? -inner.val : inner.val,
          isBarePct: inner.isBarePct,
          pctBase: typeof inner.pctBase === 'number' ? (op === 'minus' ? -inner.pctBase : inner.pctBase) : undefined,
        };
      }
      return parsePow(depth);
    }
    function parsePow(depth) {
      const base = parsePost(depth);
      if (peek() && peek().kind === 'pow') {
        next();
        const exp = parseUnary(depth + 1);
        if (Math.abs(exp.val) > 300) throw new Error('Eksponen melebihi batas');
        const out = Math.pow(base.val, exp.val);
        if (!Number.isFinite(out)) throw new Error('Overflow');
        return { val: out, isBarePct: false };
      }
      return base;
    }
    function parsePost(depth) {
      const base = parsePrim(depth);
      let val = base;
      let pctCount = 0;
      while (peek() && peek().kind === 'pct') {
        next();
        pctCount++;
        val /= 100;
      }
      return { val, isBarePct: pctCount === 1, pctBase: pctCount === 1 ? base : undefined };
    }
    function parsePrim(depth) {
      const t = peek();
      if (!t) throw new Error('Ekspresi tidak lengkap');
      if (t.kind === 'num') {
        next();
        return t.val;
      }
      if (t.kind === 'lp') {
        next();
        const v = parseAdd(depth + 1);
        if (!peek() || peek().kind !== 'rp') throw new Error('Kurung tidak cocok');
        next();
        return v;
      }
      throw new Error('Sintaks tidak valid');
    }
    try {
      const rawVal = parseAdd(0);
      if (pos < tokens.length || !Number.isFinite(rawVal)) return { ok: false, error: 'Sintaks tidak valid' };
      const clean = Math.abs(rawVal) < 1e-12 ? 0 : Number(rawVal.toPrecision(12));
      return {
        ok: true,
        formatted: clean.toLocaleString('en-US', { maximumFractionDigits: 8 }),
        copyText: String(clean),
      };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Error' };
    }
  }

  const VM_CURRENCY_CATALOG = [
    { code: 'IDR', label: 'IDR · Indonesia', kw: 'indonesia jakarta rupiah idr' },
    { code: 'USD', label: 'USD · Amerika Serikat', kw: 'amerika serikat united states usa dollar usd' },
    { code: 'SAR', label: 'SAR · Arab Saudi', kw: 'arab saudi saudi arabia riyal mekah madinah umroh sar' },
    { code: 'KRW', label: 'KRW · Korea Selatan', kw: 'korea selatan south korea seoul won krw' },
    { code: 'JPY', label: 'JPY · Jepang', kw: 'jepang japan tokyo yen jpy' },
    { code: 'SGD', label: 'SGD · Singapura', kw: 'singapura singapore dollar sgd' },
    { code: 'MYR', label: 'MYR · Malaysia', kw: 'malaysia kuala lumpur ringgit myr' },
    { code: 'EUR', label: 'EUR · Uni Eropa', kw: 'eropa europe euro jerman prancis belanda eur' },
    { code: 'GBP', label: 'GBP · Inggris', kw: 'inggris uk britania british pound gbp' },
    { code: 'AUD', label: 'AUD · Australia', kw: 'australia dollar aud' },
    { code: 'CNY', label: 'CNY · Tiongkok', kw: 'tiongkok china cina yuan renminbi cny' },
    { code: 'THB', label: 'THB · Thailand', kw: 'thailand bangkok baht thb' },
    { code: 'PHP', label: 'PHP · Filipina', kw: 'filipina philippines manila peso php' },
    { code: 'VND', label: 'VND · Vietnam', kw: 'vietnam dong vnd' },
    { code: 'AED', label: 'AED · Uni Emirat Arab', kw: 'uni emirat arab uae dubai dirham aed' },
    { code: 'QAR', label: 'QAR · Qatar', kw: 'qatar doha riyal qar' },
    { code: 'KWD', label: 'KWD · Kuwait', kw: 'kuwait dinar kwd' },
    { code: 'TRY', label: 'TRY · Turki', kw: 'turki turkey istanbul lira try' },
    { code: 'INR', label: 'INR · India', kw: 'india rupee inr' },
    { code: 'CHF', label: 'CHF · Swiss', kw: 'swiss switzerland franc chf' },
    { code: 'CAD', label: 'CAD · Kanada', kw: 'kanada canada dollar cad' },
    { code: 'HKD', label: 'HKD · Hong Kong', kw: 'hong kong dollar hkd' },
    { code: 'TWD', label: 'TWD · Taiwan', kw: 'taiwan dollar twd' },
    { code: 'NZD', label: 'NZD · Selandia Baru', kw: 'selandia baru new zealand dollar nzd' },
    { code: 'BRL', label: 'BRL · Brasil', kw: 'brasil brazil real brl' },
    { code: 'MXN', label: 'MXN · Meksiko', kw: 'meksiko mexico peso mxn' },
    { code: 'ZAR', label: 'ZAR · Afrika Selatan', kw: 'afrika selatan south africa rand zar' },
    { code: 'EGP', label: 'EGP · Mesir', kw: 'mesir egypt kairo pound egp' },
    { code: 'BND', label: 'BND · Brunei Darussalam', kw: 'brunei dollar bnd' },
    { code: 'PKR', label: 'PKR · Pakistan', kw: 'pakistan rupee pkr' },
    { code: 'BDT', label: 'BDT · Bangladesh', kw: 'bangladesh taka bdt' },
    { code: 'OMR', label: 'OMR · Oman', kw: 'oman rial omr' },
    { code: 'BHD', label: 'BHD · Bahrain', kw: 'bahrain dinar bhd' },
    { code: 'JOD', label: 'JOD · Yordania', kw: 'yordania jordan dinar jod' },
  ];

  const VM_CONV_META = {
    currency: {
      units: VM_CURRENCY_CATALOG.map((c) => c.code),
      defFrom: 'USD',
      defTo: 'IDR',
      rates: {
        USD: 1,
        IDR: 16250,
        SAR: 3.75,
        KRW: 1390,
        JPY: 154,
        SGD: 1.34,
        MYR: 4.45,
        EUR: 0.92,
        GBP: 0.79,
        AUD: 1.53,
        CNY: 7.24,
        THB: 34.6,
        PHP: 58.6,
        VND: 25400,
        AED: 3.6725,
        QAR: 3.64,
        KWD: 0.307,
        TRY: 34.4,
        INR: 84.4,
        CHF: 0.88,
        CAD: 1.4,
        HKD: 7.78,
        TWD: 32.5,
        NZD: 1.69,
        BRL: 5.79,
        MXN: 20.3,
        ZAR: 18.1,
        EGP: 49.4,
        BND: 1.34,
        PKR: 277.8,
        BDT: 119.5,
        OMR: 0.385,
        BHD: 0.376,
        JOD: 0.709,
      },
    },
    length: { units: ['mm', 'cm', 'm', 'km', 'in', 'ft', 'mi'], defFrom: 'm', defTo: 'cm', factors: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, mi: 1609.344 } },
    mass: { units: ['mg', 'g', 'kg', 'oz', 'lb'], defFrom: 'kg', defTo: 'g', factors: { mg: 0.001, g: 1, kg: 1000, oz: 28.349523125, lb: 453.59237 } },
    temperature: { units: ['C', 'F', 'K'], defFrom: 'C', defTo: 'F' },
    data: { units: ['B', 'KB', 'MB', 'GB', 'KiB', 'MiB', 'GiB'], defFrom: 'GB', defTo: 'MB', factors: { B: 1, KB: 1e3, MB: 1e6, GB: 1e9, KiB: 1024, MiB: 1048576, GiB: 1073741824 } },
    timezone: { units: ['WIB', 'WITA', 'WIT', 'UTC'], defFrom: 'WIB', defTo: 'UTC', offsets: { WIB: 7, WITA: 8, WIT: 9, UTC: 0 } },
  };

  function getFilteredShowcaseCurrencies(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return VM_CURRENCY_CATALOG;
    return VM_CURRENCY_CATALOG.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.label.toLowerCase().includes(q) ||
        c.kw.includes(q)
    );
  }

  function populateSelectOptions(selectEl, list, selectedVal) {
    if (!selectEl) return;
    clearNode(selectEl);
    list.forEach((entry) => {
      const value = typeof entry === 'string' ? entry : entry.code;
      const text =
        typeof entry === 'string'
          ? entry === 'C'
            ? '°C'
            : entry === 'F'
            ? '°F'
            : entry
          : entry.label;
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = text;
      if (value === selectedVal) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  function computeShowcaseConversion() {
    if (!el.convResult || !el.convInput || !el.convFromSelect || !el.convToSelect) return '';
    const cat = state.convCategory;
    const from = el.convFromSelect.value;
    const to = el.convToSelect.value;
    const raw = (el.convInput.value || '').trim();
    if (cat === 'timezone') {
      const m = /^(\d{1,2})[:.](\d{2})$/.exec(raw);
      const h = m ? Number(m[1]) : Number(raw);
      const min = m ? Number(m[2]) : 0;
      if (!Number.isFinite(h) || h < 0 || h > 23 || min < 0 || min > 59) {
        el.convResult.textContent = '—';
        return '';
      }
      const offs = VM_CONV_META.timezone.offsets;
      let total = h * 60 + min + (offs[to] - offs[from]) * 60;
      while (total < 0) total += 1440;
      while (total >= 1440) total -= 1440;
      const out = `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')} ${to}`;
      el.convResult.textContent = out;
      return out;
    }
    const num = Number(raw.replace(/,/g, ''));
    if (!raw || !Number.isFinite(num)) {
      el.convResult.textContent = '—';
      return '';
    }
    let outVal = 0;
    if (cat === 'currency') {
      const r = VM_CONV_META.currency.rates;
      outVal = (num / r[from]) * r[to];
      const dec = to === 'IDR' || to === 'JPY' || to === 'KRW' || to === 'VND' ? 0 : 2;
      const text = `${Number(outVal.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: dec })} ${to}`;
      el.convResult.textContent = text;
      return Number(outVal.toFixed(dec)).toString();
    }
    if (cat === 'temperature') {
      const c = from === 'C' ? num : from === 'F' ? ((num - 32) * 5) / 9 : num - 273.15;
      outVal = to === 'C' ? c : to === 'F' ? (c * 9) / 5 + 32 : c + 273.15;
    } else {
      const f = VM_CONV_META[cat].factors;
      outVal = (num * f[from]) / f[to];
    }
    const clean = Math.abs(outVal) < 1e-12 ? 0 : Number(outVal.toPrecision(10));
    const unitLabel = to === 'C' ? '°C' : to === 'F' ? '°F' : to;
    el.convResult.textContent = `${clean.toLocaleString('en-US', { maximumFractionDigits: 6 })} ${unitLabel}`;
    return String(clean);
  }

  const CAL_MONTHS_ID = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  const CAL_MONTHS_SHORT_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const CAL_WEEKDAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  function formatLocalISODate(dt) {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function sanitizeShowcaseReminderTitle(raw) {
    return String(raw || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[\u0000-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
  }

  function renderCalendarShowcase() {
    if (!el.calGrid || !el.calAgendaList) return;
    const now = new Date();
    const todayISO = formatLocalISODate(now);
    if (!state.calSelectedDateISO) {
      state.calSelectedDateISO = todayISO;
    }

    const year = state.calViewYear;
    const month0 = state.calViewMonth;
    const first = new Date(year, month0, 1, 12, 0, 0, 0);
    const actualY = first.getFullYear();
    const actualM = first.getMonth();
    const daysInMonth = new Date(actualY, actualM + 1, 0, 12, 0, 0, 0).getDate();
    const firstDowMon0 = (first.getDay() + 6) % 7;
    const totalCells = firstDowMon0 + daysInMonth > 35 ? 42 : 35;

    if (el.calMonthLabel) {
      el.calMonthLabel.textContent = `${CAL_MONTHS_ID[actualM] || ''} ${actualY}`;
    }

    const onceDates = new Set(
      state.calReminders
        .filter((r) => r.enabled && r.repeat === 'once')
        .map((r) => r.dateISO)
    );

    clearNode(el.calGrid);
    for (let i = 0; i < totalCells; i++) {
      const cellDt = new Date(actualY, actualM, 1 - firstDowMon0 + i, 12, 0, 0, 0);
      const cellISO = formatLocalISODate(cellDt);
      const inMonth = cellDt.getMonth() === actualM;
      const isToday = cellISO === todayISO;
      const isPast = cellISO < todayISO;
      const isSelected = cellISO === state.calSelectedDateISO;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vm-cal-day';
      btn.setAttribute('data-calendar-date', cellISO);
      btn.setAttribute('data-in-month', inMonth ? 'true' : 'false');
      if (!inMonth) btn.classList.add('is-out');
      if (isPast) btn.classList.add('is-past');
      if (isToday) btn.classList.add('is-today');
      if (isSelected) btn.classList.add('is-selected');

      const numSpan = document.createElement('span');
      numSpan.textContent = String(cellDt.getDate());
      btn.appendChild(numSpan);

      if (onceDates.has(cellISO)) {
        const dot = document.createElement('span');
        dot.className = 'vm-cal-day-dot';
        dot.setAttribute('aria-hidden', 'true');
        btn.appendChild(dot);
      }

      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.calSelectedDateISO = cellISO;
        if (!inMonth) {
          state.calViewYear = cellDt.getFullYear();
          state.calViewMonth = cellDt.getMonth();
        }
        renderCalendarShowcase();
      });

      el.calGrid.appendChild(btn);
    }

    const [sy, sm, sd] = state.calSelectedDateISO.split('-').map(Number);
    const selDt = new Date(sy, sm - 1, sd, 12, 0, 0, 0);
    if (el.calSelectedLabel) {
      const wLabel = CAL_WEEKDAYS_ID[selDt.getDay()] || '';
      const mLabel = CAL_MONTHS_SHORT_ID[selDt.getMonth()] || '';
      el.calSelectedLabel.textContent = `${wLabel}, ${sd} ${mLabel}${state.calSelectedDateISO === todayISO ? ' · Hari Ini' : ''}`;
    }
    if (el.calCountBadge) {
      el.calCountBadge.textContent = `${state.calReminders.length}/50`;
    }
    if (el.calTodayBtn) {
      const isDefaultTodayView =
        actualY === now.getFullYear() &&
        actualM === now.getMonth() &&
        state.calSelectedDateISO === todayISO;
      el.calTodayBtn.hidden = isDefaultTodayView;
    }

    const isSelectedPast = state.calSelectedDateISO < todayISO;
    if (el.calRepeatSelect) {
      const onceOpt = el.calRepeatSelect.querySelector('option[value="once"]');
      if (onceOpt) {
        onceOpt.disabled = isSelectedPast;
      }
      if (isSelectedPast && el.calRepeatSelect.value === 'once') {
        el.calRepeatSelect.value = 'daily';
      }
    }

    const dayItems = state.calReminders
      .filter((r) => {
        if (r.repeat === 'once') return r.dateISO === state.calSelectedDateISO;
        if (state.calSelectedDateISO < r.dateISO) return false;
        if (r.repeat === 'daily') return true;
        const dow = selDt.getDay();
        return dow >= 1 && dow <= 5;
      })
      .slice()
      .sort((a, b) => (a.timeHHMM < b.timeHHMM ? -1 : a.timeHHMM > b.timeHHMM ? 1 : 0));

    clearNode(el.calAgendaList);
    if (dayItems.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'vm-cal-row-tag';
      empty.style.alignSelf = 'center';
      empty.style.marginTop = '18px';
      empty.textContent = 'Belum ada agenda di tanggal ini';
      el.calAgendaList.appendChild(empty);
      return;
    }

    dayItems.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'vm-cal-agenda-row';
      row.setAttribute('data-calendar-agenda-item', item.id);

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = `vm-cal-toggle-btn${item.enabled ? ' is-enabled' : ''}`;
      toggleBtn.textContent = item.enabled ? '✓' : '';
      toggleBtn.setAttribute('aria-label', item.enabled ? 'Nonaktifkan pengingat' : 'Aktifkan pengingat');
      toggleBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        item.enabled = !item.enabled;
        if (!item.enabled) item.snoozed = false;
        renderCalendarShowcase();
      });

      const timeSpan = document.createElement('span');
      timeSpan.className = 'vm-cal-row-time tabular';
      timeSpan.textContent = item.timeHHMM;

      const titleSpan = document.createElement('span');
      titleSpan.className = `vm-cal-row-title${item.enabled ? '' : ' is-disabled'}`;
      titleSpan.textContent = item.title;

      row.appendChild(toggleBtn);
      row.appendChild(timeSpan);
      row.appendChild(titleSpan);

      if (item.repeat !== 'once') {
        const repTag = document.createElement('span');
        repTag.className = 'vm-cal-row-tag';
        repTag.textContent = item.repeat === 'daily' ? 'Harian' : 'Sen–Jum';
        row.appendChild(repTag);
      }

      if (item.snoozed) {
        const snTag = document.createElement('span');
        snTag.className = 'vm-cal-row-tag is-snoozed';
        snTag.textContent = 'Snoozed';
        row.appendChild(snTag);
      }

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'vm-cal-del-btn';
      delBtn.textContent = '×';
      delBtn.setAttribute('aria-label', `Hapus ${item.title}`);
      delBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.calReminders = state.calReminders.filter((r) => r.id !== item.id);
        renderCalendarShowcase();
      });
      row.appendChild(delBtn);

      el.calAgendaList.appendChild(row);
    });
  }

  function initV250CalendarShowcase() {
    const now = new Date();
    const todayISO = formatLocalISODate(now);
    state.calViewYear = now.getFullYear();
    state.calViewMonth = now.getMonth();
    state.calSelectedDateISO = todayISO;
    if (state.calReminders.length === 0) {
      state.calReminders = [
        {
          id: 'vm-rem-1',
          title: 'Standup Tim',
          dateISO: todayISO,
          timeHHMM: '09:00',
          repeat: 'weekdays',
          enabled: true,
          snoozed: false,
        },
        {
          id: 'vm-rem-2',
          title: 'Review Rilis CASA',
          dateISO: todayISO,
          timeHHMM: '16:00',
          repeat: 'once',
          enabled: true,
          snoozed: false,
        },
      ];
    }

    if (el.calPrevBtn) {
      el.calPrevBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const prev = new Date(state.calViewYear, state.calViewMonth - 1, 1, 12, 0, 0, 0);
        state.calViewYear = prev.getFullYear();
        state.calViewMonth = prev.getMonth();
        renderCalendarShowcase();
      });
    }
    if (el.calNextBtn) {
      el.calNextBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const next = new Date(state.calViewYear, state.calViewMonth + 1, 1, 12, 0, 0, 0);
        state.calViewYear = next.getFullYear();
        state.calViewMonth = next.getMonth();
        renderCalendarShowcase();
      });
    }
    if (el.calTodayBtn) {
      el.calTodayBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const cur = new Date();
        const curISO = formatLocalISODate(cur);
        state.calViewYear = cur.getFullYear();
        state.calViewMonth = cur.getMonth();
        state.calSelectedDateISO = curISO;
        renderCalendarShowcase();
      });
    }
    if (el.calTitleInput) {
      el.calTitleInput.addEventListener('click', (ev) => ev.stopPropagation());
      el.calTitleInput.addEventListener('keydown', (ev) => ev.stopPropagation());
    }
    if (el.calTimeInput) {
      el.calTimeInput.addEventListener('click', (ev) => ev.stopPropagation());
      el.calTimeInput.addEventListener('keydown', (ev) => ev.stopPropagation());
    }
    if (el.calRepeatSelect) {
      el.calRepeatSelect.addEventListener('click', (ev) => ev.stopPropagation());
    }

    if (el.calAddForm) {
      el.calAddForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (state.calReminders.length >= 50) return;
        const cleanTitle = sanitizeShowcaseReminderTitle(el.calTitleInput?.value || '');
        if (!cleanTitle) return;
        const timeVal = el.calTimeInput?.value || '09:00';
        const curToday = formatLocalISODate(new Date());
        let repeatVal = el.calRepeatSelect?.value || 'once';
        if (state.calSelectedDateISO < curToday && repeatVal === 'once') {
          repeatVal = 'daily';
        }
        state.calReminders.push({
          id: `vm-rem-${Date.now().toString(36)}`,
          title: cleanTitle,
          dateISO: state.calSelectedDateISO,
          timeHHMM: timeVal,
          repeat: repeatVal,
          enabled: true,
          snoozed: false,
        });
        if (el.calTitleInput) el.calTitleInput.value = '';
        renderCalendarShowcase();
      });
    }

    if (el.simRemH15Btn) {
      el.simRemH15Btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const firstActive = state.calReminders.find((r) => r.enabled);
        state.calendarEnabled = true;
        state.reminderT0Active = false;
        state.reminderH15Active = true;
        state.reminderH15Minutes = 5;
        state.reminderH15Title = firstActive ? firstActive.title : 'Standup Tim';
        state.isRestingSleep = false;
        state.hudKind = '';
        state.mode = 'resting';
        state.capsuleState = 'idle';
        syncUI();
      });
    }

    const openCalendarFromHeadsUp = (ev) => {
      if (ev) ev.stopPropagation();
      state.calendarEnabled = true;
      state.isRestingSleep = false;
      state.hudKind = '';
      state.capsuleState = 'expanded';
      state.expandedTab = 'calendar';
      renderCalendarShowcase();
      syncUI();
    };

    if (el.reminderSatPill) {
      el.reminderSatPill.addEventListener('click', openCalendarFromHeadsUp);
    }
    if (el.m6ReminderChip) {
      el.m6ReminderChip.addEventListener('click', openCalendarFromHeadsUp);
    }

    if (el.simRemT0Btn) {
      el.simRemT0Btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const firstActive = state.calReminders.find((r) => r.enabled);
        state.calendarEnabled = true;
        state.reminderH15Active = false;
        state.reminderT0Active = true;
        state.reminderAlertTitle = firstActive ? firstActive.title : 'Standup Tim';
        state.reminderAlertTime = firstActive ? firstActive.timeHHMM : '09:00';
        state.isRestingSleep = false;
        state.hudKind = '';
        if (state.expandedTab === 'calendar') {
          state.capsuleState = 'idle';
        }
        syncUI();
      });
    }

    const handleShowcaseReminderSnooze = (ev) => {
      if (ev) ev.stopPropagation();
      const target = state.calReminders.find((r) => r.enabled && r.title === state.reminderAlertTitle) || state.calReminders[0];
      if (target) target.snoozed = true;
      state.reminderT0Active = false;
      state.reminderH15Active = true;
      state.reminderH15Minutes = 5;
      state.reminderH15Title = state.reminderAlertTitle;
      renderCalendarShowcase();
      syncUI();
    };

    const handleShowcaseReminderDismiss = (ev) => {
      if (ev) ev.stopPropagation();
      state.reminderT0Active = false;
      syncUI();
    };

    if (el.reminderSnoozeBtn) el.reminderSnoozeBtn.addEventListener('click', handleShowcaseReminderSnooze);
    if (el.expandedReminderSnoozeBtn) el.expandedReminderSnoozeBtn.addEventListener('click', handleShowcaseReminderSnooze);
    if (el.reminderDismissBtn) el.reminderDismissBtn.addEventListener('click', handleShowcaseReminderDismiss);
    if (el.expandedReminderDismissBtn) el.expandedReminderDismissBtn.addEventListener('click', handleShowcaseReminderDismiss);

    renderCalendarShowcase();
  }

  function initV240ShowcaseFeatures() {
    // Quick Nav Visibility Icon Bar inside Control Center (pure icon toggles + < > pagination)
    const bindNavVisToggle = (btn, key) => {
      if (!btn) return;
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.hiddenNavModules[key] = !state.hiddenNavModules[key];
        syncUI();
      });
    };
    bindNavVisToggle(el.ccToggleMusic, 'music');
    bindNavVisToggle(el.ccToggleFocus, 'focus');
    bindNavVisToggle(el.ccToggleDropzone, 'dropZone');
    bindNavVisToggle(el.ccToggleIbadah, 'ibadah');
    bindNavVisToggle(el.ccToggleCalc, 'calculator');
    bindNavVisToggle(el.ccToggleCalendar, 'calendar');

    if (el.ccModPrev) {
      el.ccModPrev.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.ccModPage = Math.max(0, state.ccModPage - 1);
        syncCapsuleUI();
      });
    }
    if (el.ccModNext) {
      el.ccModNext.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.ccModPage += 1;
        syncCapsuleUI();
      });
    }

    // Wi-Fi Adaptive Simulator Drawer (Password / 802.1X Enterprise / Captive Portal)
    if (el.ccWifiBtn) {
      el.ccWifiBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.wifiDrawerOpen = !state.wifiDrawerOpen;
        syncCapsuleUI();
      });
    }
    if (el.ccWifiCloseBtn) {
      el.ccWifiCloseBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.wifiDrawerOpen = false;
        syncCapsuleUI();
      });
    }
    if (el.ccPortalSimBtn) {
      el.ccPortalSimBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.wifiPortalActive = !state.wifiPortalActive;
        syncCapsuleUI();
      });
    }
    if (el.ccPortalOpenBtn) {
      el.ccPortalOpenBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (el.ccWifiNote) {
          el.ccWifiNote.textContent = 'Membuka http://www.msftconnecttest.com/redirect via ShellExecuteW.';
          el.ccWifiNote.hidden = false;
        }
      });
    }
    if (el.wifiPwdToggle && el.wifiPwdForm) {
      el.wifiPwdToggle.addEventListener('click', (ev) => {
        ev.stopPropagation();
        el.wifiPwdForm.hidden = !el.wifiPwdForm.hidden;
        if (!el.wifiPwdForm.hidden && el.wifiPwdInput) el.wifiPwdInput.focus();
      });
    }
    if (el.wifiPwdForm && el.wifiPwdInput) {
      el.wifiPwdForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const pwd = el.wifiPwdInput.value || '';
        el.wifiPwdInput.value = '';
        if (pwd.length < 8) {
          if (el.ccWifiNote) {
            el.ccWifiNote.textContent = 'Password minimal 8 karakter (profil dibatalkan).';
            el.ccWifiNote.hidden = false;
          }
          return;
        }
        state.wifiConnectedSsid = 'CoffeeShop_Guest';
        el.wifiPwdForm.hidden = true;
        if (el.wifiStatusStudio) el.wifiStatusStudio.textContent = 'Saved';
        if (el.ccWifiNote) {
          el.ccWifiNote.textContent = 'Terhubung via profil in-memory WPA2-AES (0 file disk).';
          el.ccWifiNote.hidden = false;
        }
        syncCapsuleUI();
      });
    }
    if (el.wifiEntBtn) {
      el.wifiEntBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (el.ccWifiNote) {
          el.ccWifiNote.textContent = 'Enterprise 802.1X dialihkan ke ms-availablenetworks: Windows.';
          el.ccWifiNote.hidden = false;
        }
      });
    }

    // Quick Calculator Split 2-Col + Keypad & Searchable Converter (v2.4.0)
    const syncCalcOutput = () => {
      if (!el.calcInput || !el.calcResult) return '';
      const res = evalShowcaseMath(el.calcInput.value);
      el.calcResult.textContent = res.ok ? `= ${res.formatted}` : res.error;
      return res.ok ? res.copyText : '';
    };
    const flashShowcaseKey = (keyId) => {
      const target = el.calcKeypadButtons.find(
        (btn) => btn.getAttribute('data-calc-key') === keyId
      );
      if (!target) return;
      target.classList.add('is-pressed');
      window.setTimeout(() => {
        target.classList.remove('is-pressed');
      }, 130);
    };
    const copyCalcValue = () => {
      const copyVal = syncCalcOutput();
      if (!copyVal) return;
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(copyVal).catch(() => {});
      }
      if (el.calcCopyBtn) {
        el.calcCopyBtn.textContent = 'Tersalin';
        window.setTimeout(() => {
          if (el.calcCopyBtn) el.calcCopyBtn.textContent = 'Salin';
        }, 1200);
      }
    };
    const syncCurrencyDropdownFilter = (preserveCurrent = true) => {
      if (state.convCategory !== 'currency') return;
      const query = el.convCurrencySearch ? el.convCurrencySearch.value : '';
      const matches = getFilteredShowcaseCurrencies(query);
      const list = matches.length > 0 ? matches : VM_CURRENCY_CATALOG;
      const curFrom = preserveCurrent && el.convFromSelect ? el.convFromSelect.value : 'USD';
      const curTo = preserveCurrent && el.convToSelect ? el.convToSelect.value : 'IDR';
      const nextFrom = list.some((c) => c.code === curFrom) ? curFrom : list[0].code;
      const nextTo = list.some((c) => c.code === curTo)
        ? curTo
        : list.find((c) => c.code !== nextFrom)?.code || list[0].code;
      populateSelectOptions(el.convFromSelect, list, nextFrom);
      populateSelectOptions(el.convToSelect, list, nextTo);
      computeShowcaseConversion();
    };
    const syncConvCategory = (cat) => {
      state.convCategory = VM_CONV_META[cat] ? cat : 'currency';
      const isCurrency = state.convCategory === 'currency';
      if (el.convSearchRow) el.convSearchRow.hidden = !isCurrency;
      const meta = VM_CONV_META[state.convCategory];
      if (isCurrency) {
        if (el.convCurrencySearch) el.convCurrencySearch.value = '';
        populateSelectOptions(el.convFromSelect, VM_CURRENCY_CATALOG, meta.defFrom);
        populateSelectOptions(el.convToSelect, VM_CURRENCY_CATALOG, meta.defTo);
      } else {
        populateSelectOptions(el.convFromSelect, meta.units, meta.defFrom);
        populateSelectOptions(el.convToSelect, meta.units, meta.defTo);
      }
      if (el.convInput) {
        el.convInput.value = state.convCategory === 'timezone' ? '14:00' : isCurrency ? '10' : '1';
      }
      computeShowcaseConversion();
    };

    el.calcSubButtons.forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const sub = btn.getAttribute('data-calc-sub');
        if (!sub) return;
        state.calcSubMode = sub;
        el.calcSubButtons.forEach((b) => {
          const active = b.getAttribute('data-calc-sub') === sub;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (el.calcPane) el.calcPane.hidden = sub !== 'calc';
        if (el.convPane) el.convPane.hidden = sub !== 'convert';
      });
    });

    if (el.calcInput) {
      el.calcInput.addEventListener('input', () => {
        el.calcInput.value = el.calcInput.value.replace(/[xX]/g, '*');
        syncCalcOutput();
      });
      el.calcInput.addEventListener('keydown', (ev) => {
        ev.stopPropagation();
        if (ev.key === 'Enter') {
          ev.preventDefault();
          copyCalcValue();
          return;
        }
        if (ev.key === 'Escape') {
          ev.preventDefault();
          el.calcInput.value = '';
          syncCalcOutput();
          return;
        }
        const keyId =
          ev.key === 'Backspace'
            ? 'backspace'
            : ev.key === 'x' || ev.key === 'X'
            ? '*'
            : ev.key;
        flashShowcaseKey(keyId);
      });
      el.calcInput.addEventListener('click', (ev) => ev.stopPropagation());
      syncCalcOutput();
    }
    el.calcKeypadButtons.forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const key = btn.getAttribute('data-calc-key');
        if (!key || !el.calcInput) return;
        flashShowcaseKey(key);
        if (key === 'backspace') {
          el.calcInput.value = el.calcInput.value.slice(0, -1);
        } else if (el.calcInput.value.length < 128) {
          el.calcInput.value += key;
        }
        syncCalcOutput();
      });
    });
    if (el.calcClearBtn && el.calcInput) {
      el.calcClearBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        el.calcInput.value = '';
        syncCalcOutput();
      });
    }
    if (el.calcCopyBtn) {
      el.calcCopyBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        copyCalcValue();
      });
    }
    if (el.convCurrencySearch) {
      el.convCurrencySearch.addEventListener('input', (ev) => {
        ev.stopPropagation();
        syncCurrencyDropdownFilter(true);
      });
      el.convCurrencySearch.addEventListener('click', (ev) => ev.stopPropagation());
      el.convCurrencySearch.addEventListener('keydown', (ev) => ev.stopPropagation());
    }
    if (el.convCatSelect) {
      el.convCatSelect.addEventListener('change', (ev) => {
        ev.stopPropagation();
        syncConvCategory(el.convCatSelect.value);
      });
    }
    if (el.convInput) {
      el.convInput.addEventListener('input', computeShowcaseConversion);
      el.convInput.addEventListener('click', (ev) => ev.stopPropagation());
    }
    if (el.convFromSelect) el.convFromSelect.addEventListener('change', computeShowcaseConversion);
    if (el.convToSelect) el.convToSelect.addEventListener('change', computeShowcaseConversion);
    if (el.convSwapBtn && el.convFromSelect && el.convToSelect) {
      el.convSwapBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const prevFrom = el.convFromSelect.value;
        el.convFromSelect.value = el.convToSelect.value;
        el.convToSelect.value = prevFrom;
        computeShowcaseConversion();
      });
    }
    if (el.convCopyBtn) {
      el.convCopyBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const copyVal = computeShowcaseConversion();
        if (!copyVal) return;
        if (navigator.clipboard?.writeText) {
          void navigator.clipboard.writeText(copyVal).catch(() => {});
        }
        el.convCopyBtn.textContent = 'Tersalin';
        window.setTimeout(() => {
          if (el.convCopyBtn) el.convCopyBtn.textContent = 'Salin';
        }, 1200);
      });
    }
    syncConvCategory('currency');
  }

  function initVirtualMonitorControls() {
    el.modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-vm-mode');
        if (next) switchMode(next);
      });
    });

    el.m6TabButtons.forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const tab = btn.getAttribute('data-m6-tab');
        state.capsuleState = 'expanded';
        state.isRestingSleep = false;
        state.hudKind = '';
        if (tab === 'music') {
          state.expandedTab = 'music';
          if (state.mode !== 'ibadah') state.mode = 'lyrics';
        } else if (tab === 'todo') {
          state.expandedTab = 'todo';
          if (state.mode !== 'ibadah') state.mode = 'todo';
        } else if (tab === 'hud') {
          state.expandedTab = 'control';
          if (state.mode !== 'ibadah') state.mode = 'hud';
        } else if (tab === 'dropzone') {
          state.expandedTab = 'dropzone';
          if (state.mode !== 'ibadah') state.mode = 'dropzone';
        } else if (tab === 'ibadah') {
          state.ibadahEnabled = true;
          state.expandedTab = 'ibadah';
          if (state.mode !== 'ibadah') state.mode = 'ibadah';
        } else if (tab === 'calc') {
          state.calcEnabled = true;
          state.expandedTab = 'calc';
        } else if (tab === 'calendar') {
          state.calendarEnabled = true;
          state.expandedTab = 'calendar';
          renderCalendarShowcase();
        }
        syncUI();
      });
    });

    initV240ShowcaseFeatures();
    initV250CalendarShowcase();

    el.musicSubButtons.forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const sub = btn.getAttribute('data-music-sub');
        if (sub) {
          state.musicSubTab = sub;
          syncCapsuleUI();
        }
      });
    });

    if (el.replayIntroBtn) {
      el.replayIntroBtn.addEventListener('click', startIntroMorphSequence);
    }

    // Hover & Click on Native Notch Assembly
    if (el.capsule) {
      el.capsule.addEventListener('mouseenter', () => {
        if (state.mode === 'resting' && state.isRestingSleep) {
          state.isRestingSleep = false;
          syncUI();
        }
      });

      el.capsule.addEventListener('click', (ev) => {
        if (ev.target && ev.target.closest('button')) return;
        // hoverExpandLocked parity during Pengingat Ibadah T-0 or Jadwal T-0 idle pill
        if (state.capsuleState === 'idle' && (state.prayerAlertActive || state.reminderT0Active)) return;
        if (state.capsuleState === 'idle') {
          state.isRestingSleep = false;
          state.capsuleState = 'expanded';
          state.idleLyricMinimized = false;
          syncUI();
        }
      });

      el.capsule.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        if (state.capsuleState !== 'expanded') {
          openDropZoneTarget(true);
        } else {
          el.capsule.setAttribute('data-drop-hover', 'true');
        }
      });

      el.capsule.addEventListener('dragleave', () => {
        el.capsule.removeAttribute('data-drop-hover');
      });

      el.capsule.addEventListener('drop', (ev) => {
        ev.preventDefault();
        el.capsule.removeAttribute('data-drop-hover');
        const fid = ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : '';
        if (fid && !fid.startsWith('dropzone-out:')) captureFileIntoDropZone(fid);
      });
    }

    if (el.monitorScreen) {
      el.monitorScreen.addEventListener('dragover', (ev) => {
        if (state.mode !== 'dropzone') return;
        ev.preventDefault();
        const rect = el.monitorScreen.getBoundingClientRect();
        if (ev.clientY <= rect.top + 145) {
          openDropZoneTarget(true);
        }
      });

      el.monitorScreen.addEventListener('drop', (ev) => {
        if (state.mode !== 'dropzone') return;
        const rect = el.monitorScreen.getBoundingClientRect();
        const fid = ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : '';
        if (fid.startsWith('dropzone-out:')) {
          ev.preventDefault();
          const outId = fid.slice('dropzone-out:'.length);
          // Only remove on external drop below the capsule shelf (mirrors DRAGDROP_S_DROP)
          if (outId && ev.clientY > rect.top + 160) {
            state.droppedIds = state.droppedIds.filter((id) => id !== outId);
            syncUI();
          }
          return;
        }
        if (ev.clientY <= rect.top + 160) {
          ev.preventDefault();
          if (el.capsule) el.capsule.removeAttribute('data-drop-hover');
          if (fid) captureFileIntoDropZone(fid);
        }
      });
    }

    if (el.collapseBtn) {
      el.collapseBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.capsuleState = 'idle';
        syncUI();
      });
    }

    if (el.m6EyesBtn) {
      el.m6EyesBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.mode = 'resting';
        state.capsuleState = 'idle';
        state.isRestingSleep = !state.isRestingSleep;
        syncUI();
      });
    }

    if (el.expRestBtn) {
      el.expRestBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.mode = 'resting';
        state.capsuleState = 'idle';
        state.isRestingSleep = true;
        syncUI();
      });
    }

    // Alt + Space toggle & Ctrl+V Drop Zone explicit paste inside playground
    window.addEventListener('keydown', (ev) => {
      if (ev.altKey && ev.code === 'Space') {
        ev.preventDefault();
        state.isRestingSleep = false;
        state.idleLyricMinimized = false;
        state.capsuleState = state.capsuleState === 'expanded' ? 'idle' : 'expanded';
        syncUI();
        return;
      }

      if (
        (ev.ctrlKey || ev.metaKey) &&
        ev.key.toLowerCase() === 'v' &&
        state.expandedTab === 'dropzone' &&
        state.capsuleState === 'expanded'
      ) {
        const activeTag = document.activeElement ? document.activeElement.tagName : '';
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
        ev.preventDefault();
        pasteSampleIntoDropZone();
      }
    });

    if (el.sceneToggleRestBtn) {
      el.sceneToggleRestBtn.addEventListener('click', () => {
        state.isRestingSleep = !state.isRestingSleep;
        if (state.isRestingSleep) state.capsuleState = 'idle';
        syncUI();
      });
    }

    if (el.sceneToggleExpandBtn) {
      el.sceneToggleExpandBtn.addEventListener('click', () => {
        state.isRestingSleep = false;
        state.capsuleState = state.capsuleState === 'expanded' ? 'idle' : 'expanded';
        syncUI();
      });
    }

    // Pengingat Ibadah (v2.1.0 Opt-In + Interactive 5-Prayer Preview + T-0 Simulation)
    if (el.ibadahToggleBtn) {
      el.ibadahToggleBtn.addEventListener('click', () => {
        state.ibadahEnabled = !state.ibadahEnabled;
        if (!state.ibadahEnabled) {
          state.prayerAlertActive = false;
          if (state.expandedTab === 'ibadah') {
            state.expandedTab = 'control';
          }
        } else if (state.mode === 'ibadah') {
          state.expandedTab = 'ibadah';
        }
        syncUI();
      });
    }

    el.ibadahPrayerButtons.forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const key = btn.getAttribute('data-prayer-preview');
        if (key) selectIbadahPreviewPhase(key);
      });
    });

    if (el.simPrayerIdleBtn) {
      el.simPrayerIdleBtn.addEventListener('click', () => {
        state.ibadahEnabled = true;
        state.prayerAlertActive = true;
        state.capsuleState = 'idle';
        state.isRestingSleep = false;
        state.hudKind = '';
        syncUI();
      });
    }

    if (el.simPrayerBannerBtn) {
      el.simPrayerBannerBtn.addEventListener('click', () => {
        state.ibadahEnabled = true;
        state.prayerAlertActive = true;
        state.capsuleState = 'expanded';
        state.isRestingSleep = false;
        state.hudKind = '';
        syncUI();
      });
    }

    const stopDemoPrayerAlert = (ev) => {
      if (ev) ev.stopPropagation();
      state.prayerAlertActive = false;
      syncUI();
    };

    if (el.prayerStopBtn) {
      el.prayerStopBtn.addEventListener('click', stopDemoPrayerAlert);
    }
    if (el.expandedPrayerStopBtn) {
      el.expandedPrayerStopBtn.addEventListener('click', stopDemoPrayerAlert);
    }
    if (el.ibadahRefreshBtn) {
      el.ibadahRefreshBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        el.ibadahRefreshBtn.classList.remove('spinning');
        void el.ibadahRefreshBtn.offsetWidth;
        el.ibadahRefreshBtn.classList.add('spinning');
      });
    }

    // Lyrics & Music Controls + Idle Lyric Minimize
    const triggerIdleLyricMinimize = (ev) => {
      if (ev) ev.stopPropagation();
      state.mode = 'lyrics';
      state.expandedTab = 'music';
      if (state.capsuleState === 'expanded') {
        state.idleLyricMinimized = true;
        state.capsuleState = 'idle';
      } else {
        state.idleLyricMinimized = !state.idleLyricMinimized;
        if (!state.idleLyricMinimized) state.capsuleState = 'expanded';
      }
      syncUI();
    };

    if (el.sceneLyricMinimizeBtn) {
      el.sceneLyricMinimizeBtn.addEventListener('click', triggerIdleLyricMinimize);
    }
    if (el.idleLyricBtn) {
      el.idleLyricBtn.addEventListener('click', triggerIdleLyricMinimize);
    }
    if (el.expPlayBtn) {
      el.expPlayBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.musicPlaying = !state.musicPlaying;
        syncCapsuleUI();
      });
    }
    if (el.expPrevBtn) {
      el.expPrevBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.trackIndex = (state.trackIndex - 1 + QUEUE_TRACKS.length) % QUEUE_TRACKS.length;
        state.lyricIndex = 0;
        syncUI();
      });
    }
    if (el.expNextBtn) {
      el.expNextBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.trackIndex = (state.trackIndex + 1) % QUEUE_TRACKS.length;
        state.lyricIndex = 0;
        syncUI();
      });
    }
    if (el.expRepeatBtn) {
      el.expRepeatBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.repeatMode =
          state.repeatMode === 'off' ? 'all' : state.repeatMode === 'all' ? 'one' : 'off';
        syncCapsuleUI();
      });
    }
    if (el.expQueueToggle) {
      el.expQueueToggle.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.isQueuePopoutOpen = !state.isQueuePopoutOpen;
        syncCapsuleUI();
      });
    }
    if (el.expQueueClose) {
      el.expQueueClose.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.isQueuePopoutOpen = false;
        syncCapsuleUI();
      });
    }
    if (el.expLyricsToggle) {
      el.expLyricsToggle.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.isLyricsOpen = !state.isLyricsOpen;
        state.isQueuePopoutOpen = false;
        syncCapsuleUI();
      });
    }
    if (el.expSaveBtn) {
      el.expSaveBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        el.expSaveBtn.classList.add('active');
        window.setTimeout(() => {
          if (el.expSaveBtn) el.expSaveBtn.classList.remove('active');
        }, 900);
      });
    }
    if (el.expSearchBtn) {
      el.expSearchBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.musicSubTab = state.musicSubTab === 'playlists' ? 'player' : 'playlists';
        syncCapsuleUI();
      });
    }

    // To-Do & Focus Presets
    if (el.todoForm && el.todoInput) {
      el.todoForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const text = el.todoInput.value.trim();
        if (!text) return;
        state.todos.push({
          id: `td-${Date.now().toString(36)}`,
          text,
          done: false,
        });
        el.todoInput.value = '';
        syncUI();
      });
    }
    if (el.todoDualBtn) {
      el.todoDualBtn.addEventListener('click', () => {
        state.dualIdleActive = !state.dualIdleActive;
        syncUI();
      });
    }
    if (el.todoTimerBtn) {
      el.todoTimerBtn.addEventListener('click', () => {
        state.focusTimerRunning = !state.focusTimerRunning;
        syncUI();
      });
    }
    if (el.expTimerBtn) {
      el.expTimerBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.focusTimerRunning = !state.focusTimerRunning;
        syncUI();
      });
    }
    el.presetChips.forEach((chip) => {
      chip.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const mins = Number(chip.getAttribute('data-preset-mins') || 25);
        state.focusTotalMinutes = mins;
        state.focusSeconds = mins * 60;
        el.presetChips.forEach((c) => c.classList.toggle('active', c === chip));
        syncCapsuleUI();
      });
    });

    // Volume, Brightness & BT HUD Controls
    if (el.brightnessSlider) {
      el.brightnessSlider.addEventListener('input', () => {
        state.brightness = Number(el.brightnessSlider.value);
        state.capsuleState = 'idle';
        syncDesktopScenes();
        showHudChip('brightness', 'Brightness', `${state.brightness}%`, true);
      });
    }

    if (el.volumeSlider) {
      el.volumeSlider.addEventListener('input', () => {
        state.volume = Number(el.volumeSlider.value);
        state.capsuleState = 'idle';
        syncDesktopScenes();
        showHudChip('volume', 'Volume', `${state.volume}%`, true);
      });
    }

    if (el.ccBrightSlider) {
      el.ccBrightSlider.addEventListener('click', (ev) => ev.stopPropagation());
      el.ccBrightSlider.addEventListener('input', (ev) => {
        ev.stopPropagation();
        state.brightness = Number(el.ccBrightSlider.value);
        syncDesktopScenes();
        syncCapsuleUI();
      });
      el.ccBrightSlider.addEventListener('change', (ev) => {
        ev.stopPropagation();
        state.brightness = Number(el.ccBrightSlider.value);
        state.capsuleState = 'idle';
        syncDesktopScenes();
        showHudChip('brightness', 'Brightness', `${state.brightness}%`, true);
      });
    }

    if (el.ccVolSlider) {
      el.ccVolSlider.addEventListener('click', (ev) => ev.stopPropagation());
      el.ccVolSlider.addEventListener('input', (ev) => {
        ev.stopPropagation();
        state.volume = Number(el.ccVolSlider.value);
        syncDesktopScenes();
        syncCapsuleUI();
      });
      el.ccVolSlider.addEventListener('change', (ev) => {
        ev.stopPropagation();
        state.volume = Number(el.ccVolSlider.value);
        state.capsuleState = 'idle';
        syncDesktopScenes();
        showHudChip('volume', 'Volume', `${state.volume}%`, true);
      });
    }

    const triggerBtHud = (ev) => {
      if (ev) ev.stopPropagation();
      state.audioOutputLabel = 'BT Earphone • 85%';
      state.capsuleState = 'idle';
      if (el.ccBtSub) el.ccBtSub.textContent = 'Earphone · 85%';
      syncDesktopScenes();
      showHudChip('bluetooth', 'BT Earphone', '85%', false);
    };

    const triggerWiredHud = (ev) => {
      if (ev) ev.stopPropagation();
      state.audioOutputLabel = 'Wired Earphone';
      state.capsuleState = 'idle';
      syncDesktopScenes();
      showHudChip('wired', 'Wired Earphone', 'Connected', false);
    };

    if (el.simBtBtn) el.simBtBtn.addEventListener('click', triggerBtHud);
    if (el.ccBtBtn) el.ccBtBtn.addEventListener('click', triggerBtHud);
    if (el.simWiredBtn) el.simWiredBtn.addEventListener('click', triggerWiredHud);
    if (el.ccWiredBtn) el.ccWiredBtn.addEventListener('click', triggerWiredHud);

    // Drop Zone
    if (el.dropzoneConnectBtn) {
      el.dropzoneConnectBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.connectHpOpen = !state.connectHpOpen;
        syncUI();
      });
    }
    if (el.dzConnectClose) {
      el.dzConnectClose.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.connectHpOpen = false;
        syncUI();
      });
    }
    if (el.dzIfaceSelect) {
      el.dzIfaceSelect.addEventListener('change', (ev) => {
        ev.stopPropagation();
        state.connectHpIface = el.dzIfaceSelect.value === 'hotspot' ? 'hotspot' : 'wifi';
        syncUI();
      });
    }
    if (el.dzSimPhoneBtn) {
      el.dzSimPhoneBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        state.connectHpConnected = true;
        captureFileIntoDropZone('folder-hp-batch');
      });
    }
    if (el.dropzoneUndoBtn) {
      el.dropzoneUndoBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const fid = state.lastReturnedDropId;
        if (!fid) return;
        if (state.dropzoneUndoTimerId) {
          window.clearTimeout(state.dropzoneUndoTimerId);
          state.dropzoneUndoTimerId = null;
        }
        state.lastReturnedDropId = null;
        if (!state.droppedIds.includes(fid)) {
          state.droppedIds.unshift(fid);
        }
        syncUI();
      });
    }
    if (el.dropzonePasteBtn) {
      el.dropzonePasteBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        pasteSampleIntoDropZone();
      });
    }
    if (el.simDropAllBtn) {
      el.simDropAllBtn.addEventListener('click', () => {
        const nextFile =
          SAMPLE_FILES.find((f) => !state.droppedIds.includes(f.id)) || SAMPLE_FILES[0];
        captureFileIntoDropZone(nextFile.id);
      });
    }
    if (el.copyBackBtn) {
      el.copyBackBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        copyDropZoneBackToDesktop();
      });
    }

    // Live Intervals
    state.lyricIntervalId = window.setInterval(() => {
      if (state.mode === 'lyrics' && state.musicPlaying) {
        const track = getActiveTrack();
        state.lyricIndex = (state.lyricIndex + 1) % track.lyrics.length;
        renderLyricsAndQueue();
        syncCapsuleUI();
      }
    }, 2200);

    state.focusTickId = window.setInterval(() => {
      if (state.mode === 'todo' && state.focusTimerRunning) {
        state.focusSeconds = state.focusSeconds > 0 ? state.focusSeconds - 1 : 25 * 60;
        syncCapsuleUI();
      } else if (state.capsuleState === 'expanded' && resolveMode6Variant() === 'ibadah') {
        if (state.prayerCountdownSeconds > 0) {
          state.prayerCountdownSeconds -= 1;
          if (el.ibadahCountdown) {
            const sec = state.prayerCountdownSeconds;
            const hh = String(Math.floor(sec / 3600)).padStart(2, '0');
            const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
            const ss = String(sec % 60).padStart(2, '0');
            el.ibadahCountdown.textContent = `-${hh}:${mm}:${ss}`;
          }
        }
      }
    }, 1000);

    state.clockIntervalId = window.setInterval(() => {
      if (el.desktopTime) el.desktopTime.textContent = formatClockHHMM();
      if (state.capsuleState === 'idle') syncCapsuleUI();
    }, 15000);

    // Trigger Intro Morph once monitor enters viewport
    let introTriggered = false;
    const triggerIntroOnce = () => {
      if (introTriggered) return;
      introTriggered = true;
      startIntroMorphSequence();
    };

    if ('IntersectionObserver' in window && el.monitor) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            obs.disconnect();
            triggerIntroOnce();
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(el.monitor);
    } else {
      triggerIntroOnce();
    }
  }

  /**
   * Release Download Link Sync (Single Primary .exe Button)
   */
  function isSafeGitHubUrl(urlStr) {
    if (!urlStr || typeof urlStr !== 'string') return false;
    try {
      const parsed = new URL(urlStr);
      return (
        parsed.protocol === 'https:' &&
        (parsed.hostname === 'github.com' ||
          parsed.hostname === 'objects.githubusercontent.com' ||
          parsed.hostname === 'release-assets.githubusercontent.com')
      );
    } catch (_err) {
      return false;
    }
  }

  function formatMegabytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return null;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  const DL_CACHE_KEY = 'casa_dl_count_cache';
  const DL_CACHE_TTL_MS = 15 * 60 * 1000;
  const DL_COOLDOWN_MS = 6000;

  function applyReleaseMetadata(count, exeUrl, exeSize, exeVersion) {
    if (exeUrl && isSafeGitHubUrl(exeUrl) && el.primaryDownloadBtn) {
      el.primaryDownloadBtn.href = exeUrl;
    }
    if (exeSize && el.downloadSizeText) {
      const versionTag =
        typeof exeVersion === 'string' && exeVersion.trim()
          ? exeVersion.trim().startsWith('v')
            ? exeVersion.trim()
            : `v${exeVersion.trim()}`
          : 'v2.6.0';
      el.downloadSizeText.textContent = `${versionTag} · NSIS Setup (.exe) · ${exeSize}`;
    }
    if (el.downloadCountText) {
      if (Number.isFinite(count) && count >= 0) {
        el.downloadCountText.textContent = `· ${count.toLocaleString('en-US')} downloads`;
        el.downloadCountText.hidden = false;
      } else {
        el.downloadCountText.textContent = '';
        el.downloadCountText.hidden = true;
      }
    }
  }

  function revealSmartScreenGuide() {
    const guide = el.downloadSmartScreenGuide || $('download-smartscreen-guide');
    if (!guide) return;
    guide.hidden = false;
    guide.classList.add('is-visible');
  }

  function initDownloadButtonCooldown() {
    const btn = el.primaryDownloadBtn;
    let isCooldown = false;
    let timerId = null;

    if (btn) {
      btn.addEventListener('click', (ev) => {
        revealSmartScreenGuide();
        if (isCooldown) {
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        isCooldown = true;
        const labelNode = el.primaryDownloadLabel || btn.querySelector('span') || btn;
        const originalText = labelNode.textContent || 'Download CASA for Windows';
        btn.setAttribute('aria-disabled', 'true');
        btn.classList.add('is-cooldown');
        labelNode.textContent = 'Memulai unduhan...';

        if (timerId) window.clearTimeout(timerId);
        timerId = window.setTimeout(() => {
          isCooldown = false;
          timerId = null;
          btn.removeAttribute('aria-disabled');
          btn.classList.remove('is-cooldown');
          labelNode.textContent = originalText;
        }, DL_COOLDOWN_MS);
      });
    }

    document.addEventListener('click', (ev) => {
      const target = ev.target instanceof Element ? ev.target.closest('a[href]') : null;
      if (!target) return;
      const href = target.getAttribute('href') || '';
      if (/\.(exe|msi)(\?.*)?$/i.test(href)) {
        revealSmartScreenGuide();
      }
    });
  }

  async function initSmartReleaseHub() {
    try {
      const rawCache = window.localStorage.getItem(DL_CACHE_KEY);
      if (rawCache) {
        const cached = JSON.parse(rawCache);
        if (
          cached &&
          typeof cached.cachedAt === 'number' &&
          Date.now() - cached.cachedAt < DL_CACHE_TTL_MS &&
          typeof cached.count === 'number'
        ) {
          applyReleaseMetadata(
            cached.count,
            cached.exeUrl || null,
            cached.exeSize || null,
            cached.exeVersion || null
          );
          return;
        }
      }
    } catch (_err) {}

    try {
      const response = await fetch(RELEASES_API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) return;
      const releases = await response.json();
      if (!Array.isArray(releases) || releases.length === 0) return;

      // Sum download_count strictly for installer binaries (.exe and .msi), excluding .sig & latest.json
      let totalInstallerDownloads = 0;
      releases.forEach((rel) => {
        if (!rel || !Array.isArray(rel.assets)) return;
        rel.assets.forEach((asset) => {
          const name = typeof asset?.name === 'string' ? asset.name.toLowerCase() : '';
          if (name.endsWith('.exe') || name.endsWith('.msi')) {
            const c = Number(asset.download_count);
            if (Number.isFinite(c) && c > 0) {
              totalInstallerDownloads += c;
            }
          }
        });
      });

      const v2Release = releases.find((rel) => {
        if (typeof rel.tag_name !== 'string') return false;
        const m = rel.tag_name.match(/^v2\.(\d+)\.(\d+)$/);
        if (!m) return false;
        const minor = Number(m[1]);
        const patch = Number(m[2]);
        return minor > 0 || patch >= 3;
      });

      let exeUrl = null;
      let exeSize = null;
      let exeVersion = null;
      if (v2Release && Array.isArray(v2Release.assets)) {
        exeVersion = typeof v2Release.tag_name === 'string' ? v2Release.tag_name : 'v2.6.0';
        const exeAsset = v2Release.assets.find(
          (a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.exe')
        );
        if (exeAsset && isSafeGitHubUrl(exeAsset.browser_download_url)) {
          exeUrl = exeAsset.browser_download_url;
          exeSize = formatMegabytes(exeAsset.size) || '4.72 MB';
        }
      }

      applyReleaseMetadata(totalInstallerDownloads, exeUrl, exeSize, exeVersion);

      try {
        window.localStorage.setItem(
          DL_CACHE_KEY,
          JSON.stringify({
            count: totalInstallerDownloads,
            exeUrl,
            exeSize,
            exeVersion,
            cachedAt: Date.now(),
          })
        );
      } catch (_err) {}
    } catch (_err) {
      // Keep static v2.6.0 fallback link & hide download count gracefully when offline/rate-limited
    }
  }

  function initCopyHash() {
    if (!el.copyShaBtn || !el.shaValueExe || !navigator.clipboard) return;
    el.copyShaBtn.addEventListener('click', async () => {
      const hashText = (el.shaValueExe.textContent || '').trim();
      if (!hashText) return;
      try {
        await navigator.clipboard.writeText(hashText);
        el.copyShaBtn.textContent = 'Tersalin!';
        window.setTimeout(() => {
          el.copyShaBtn.textContent = 'Salin Hash';
        }, 2000);
      } catch (_err) {
        el.copyShaBtn.textContent = 'Salin Manual';
      }
    });
  }

  const RATING_LABELS = {
    1: '1/5 — Sangat Kurang',
    2: '2/5 — Perlu Perbaikan',
    3: '3/5 — Cukup Bagus',
    4: '4/5 — Sangat Bagus',
    5: '5/5 — Luar Biasa!',
  };
  const REVIEWS_PAGE_SIZE = 6;

  function renderMonochromeStars(container, ratingVal, size = 14) {
    if (!container) return;
    clearNode(container);
    const fullCount = Math.round(Math.max(0, Math.min(5, Number(ratingVal) || 0)));
    for (let i = 1; i <= 5; i++) {
      const svg = createSvgNode('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        'aria-hidden': 'true',
      });
      const path = createSvgNode('path', {
        d: 'M12 2.5l2.86 5.79 6.39.93-4.62 4.5 1.09 6.36L12 17.08l-5.72 3 1.09-6.36-4.62-4.5 6.39-.93L12 2.5z',
        fill: i <= fullCount ? '#ffffff' : 'rgba(255, 255, 255, 0.16)',
      });
      svg.appendChild(path);
      container.appendChild(svg);
    }
  }

  function formatReviewCalendarDate(d) {
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function formatReviewFullTimestamp(isoStr) {
    if (!isoStr) return '';
    try {
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return '';
      const datePart = formatReviewCalendarDate(d);
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      return `${datePart}, ${hh}:${mm}`;
    } catch (_err) {
      return '';
    }
  }

  function formatReviewDate(isoStr) {
    if (!isoStr) return '';
    try {
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return '';
      const diffSeconds = Math.floor(Math.max(0, Date.now() - d.getTime()) / 1000);
      if (diffSeconds < 60) {
        return 'Baru saja';
      }
      if (diffSeconds < 3600) {
        const mins = Math.floor(diffSeconds / 60);
        return `${mins} menit lalu`;
      }
      if (diffSeconds < 86400) {
        const hours = Math.floor(diffSeconds / 3600);
        return `${hours} jam lalu`;
      }
      const days = Math.floor(diffSeconds / 86400);
      if (days === 1) {
        return 'Kemarin';
      }
      if (days < 7) {
        return `${days} hari lalu`;
      }
      return formatReviewCalendarDate(d);
    } catch (_err) {
      return '';
    }
  }

  function hasSupabaseConfig() {
    return (
      typeof SUPABASE_URL === 'string' &&
      SUPABASE_URL.startsWith('https://') &&
      typeof SUPABASE_PUBLISHABLE_KEY === 'string' &&
      SUPABASE_PUBLISHABLE_KEY.trim().length > 0
    );
  }

  async function supabaseRequest(pathAndQuery, init = {}) {
    const base = SUPABASE_URL.replace(/\/+$/, '');
    const headers = {
      apikey: SUPABASE_PUBLISHABLE_KEY.trim(),
      ...(init.headers || {}),
    };
    return await fetch(`${base}/${pathAndQuery}`, {
      ...init,
      headers,
    });
  }

  function initReviewsHub() {
    const reviewState = {
      selectedRating: 0,
      filterRating: 'all',
      sortBy: 'newest',
      offset: 0,
      hasMore: false,
      isSubmitting: false,
      formStartPerf: performance.now(),
      formStartWall: Date.now(),
    };

    const starButtons = el.reviewStarPicker
      ? Array.from(el.reviewStarPicker.querySelectorAll('[data-star-value]'))
      : [];
    const filterButtons = el.reviewsFilterBar
      ? Array.from(el.reviewsFilterBar.querySelectorAll('[data-filter-rating]'))
      : [];

    const setStatusMessage = (msg, isError = false) => {
      if (!el.revStatus) return;
      el.revStatus.textContent = msg;
      el.revStatus.setAttribute('data-tone', isError ? 'error' : 'neutral');
    };

    const syncStarPickerUI = (previewRating = 0) => {
      const displayVal = previewRating || reviewState.selectedRating;
      starButtons.forEach((btn) => {
        const val = Number(btn.getAttribute('data-star-value') || 0);
        btn.classList.toggle('active', val <= displayVal);
        btn.setAttribute('aria-checked', val === reviewState.selectedRating ? 'true' : 'false');
      });
      if (el.reviewRatingDesc) {
        el.reviewRatingDesc.textContent = displayVal
          ? RATING_LABELS[displayVal] || `${displayVal}/5`
          : 'Pilih rating (1–5)';
      }
    };

    const syncCharCount = () => {
      if (!el.revComment || !el.revCharCount) return;
      const len = el.revComment.value.length;
      el.revCharCount.textContent = `${len}/500`;
    };

    const renderSummaryStats = (rawStats) => {
      const stats = rawStats || {
        total_reviews: 0,
        avg_rating: 0,
        count_5: 0,
        count_4: 0,
        count_3: 0,
        count_2: 0,
        count_1: 0,
      };
      const total = Math.max(0, Number(stats.total_reviews) || 0);
      const avg = total > 0 ? Number(stats.avg_rating) || 0 : 0;

      if (el.reviewsAvgScore) {
        el.reviewsAvgScore.textContent = avg.toFixed(1);
      }
      if (el.reviewsAvgStars) {
        el.reviewsAvgStars.setAttribute('aria-label', `Rating rata-rata ${avg.toFixed(1)} dari 5`);
        renderMonochromeStars(el.reviewsAvgStars, avg, 15);
      }
      if (el.reviewsTotalCount) {
        el.reviewsTotalCount.textContent = `${total.toLocaleString('en-US')} ulasan`;
      }
      if (el.reviewsSummaryHint) {
        el.reviewsSummaryHint.textContent =
          total === 0
            ? 'Belum ada ulasan terpublikasi'
            : total < 3
            ? 'Sampel awal — ulasan pertama'
            : 'Terverifikasi oleh moderator';
      }

      [5, 4, 3, 2, 1].forEach((star) => {
        const count = Math.max(0, Number(stats[`count_${star}`]) || 0);
        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
        const fillEl = el.reviewsBars?.querySelector(`[data-bar-fill="${star}"]`);
        const countEl = el.reviewsBars?.querySelector(`[data-bar-count="${star}"]`);
        const trackEl = fillEl?.parentElement;
        if (fillEl) fillEl.style.width = `${pct}%`;
        if (countEl) countEl.textContent = String(count);
        if (trackEl) {
          trackEl.setAttribute('aria-label', `Distribusi ${star} bintang: ${count}`);
        }
      });
    };

    const buildReviewCardNode = (item) => {
      const article = document.createElement('article');
      article.className = 'review-item';

      const head = document.createElement('div');
      head.className = 'review-item-head';

      const authorGroup = document.createElement('div');
      authorGroup.className = 'review-author-group';

      const authorEl = document.createElement('span');
      authorEl.className = 'review-author-name';
      authorEl.textContent = item.author_name || 'Pengguna';

      const starsWrap = document.createElement('span');
      starsWrap.className = 'reviews-stars-row';
      starsWrap.setAttribute('aria-label', `${item.rating || 5} dari 5 bintang`);
      renderMonochromeStars(starsWrap, item.rating || 5, 12);

      authorGroup.appendChild(authorEl);
      authorGroup.appendChild(starsWrap);

      const dateEl = document.createElement('time');
      dateEl.className = 'review-date';
      if (item.created_at) {
        dateEl.setAttribute('datetime', item.created_at);
        const fullCreatedTip = formatReviewFullTimestamp(item.created_at);
        if (fullCreatedTip) dateEl.setAttribute('title', fullCreatedTip);
      }
      dateEl.textContent = formatReviewDate(item.created_at);

      head.appendChild(authorGroup);
      head.appendChild(dateEl);

      const bodyEl = document.createElement('p');
      bodyEl.className = 'review-comment-text';
      bodyEl.textContent = item.comment || '';

      article.appendChild(head);
      article.appendChild(bodyEl);

      if (item.creator_reply && String(item.creator_reply).trim()) {
        const replyBox = document.createElement('div');
        replyBox.className = 'creator-reply-box';

        const replyHead = document.createElement('div');
        replyHead.className = 'creator-reply-head';

        const badge = document.createElement('span');
        badge.className = 'creator-badge';
        badge.textContent = 'Creator';

        const replyDate = document.createElement('time');
        replyDate.className = 'review-date';
        if (item.replied_at) {
          replyDate.setAttribute('datetime', item.replied_at);
          const fullReplyTip = formatReviewFullTimestamp(item.replied_at);
          if (fullReplyTip) replyDate.setAttribute('title', fullReplyTip);
        }
        replyDate.textContent = formatReviewDate(item.replied_at);

        replyHead.appendChild(badge);
        replyHead.appendChild(replyDate);

        const replyText = document.createElement('p');
        replyText.className = 'creator-reply-text';
        replyText.textContent = item.creator_reply;

        replyBox.appendChild(replyHead);
        replyBox.appendChild(replyText);
        article.appendChild(replyBox);
      }

      return article;
    };

    const showEmptyState = (message) => {
      if (!el.reviewsEmpty) return;
      el.reviewsEmpty.textContent = message;
      el.reviewsEmpty.hidden = false;
    };

    const hideEmptyState = () => {
      if (!el.reviewsEmpty) return;
      el.reviewsEmpty.hidden = true;
      el.reviewsEmpty.textContent = '';
    };

    const fetchReviewsFeed = async (append = false) => {
      if (!el.reviewsList) return;
      if (!append) {
        reviewState.offset = 0;
        clearNode(el.reviewsList);
      }

      if (!hasSupabaseConfig()) {
        if (el.reviewsMoreWrap) el.reviewsMoreWrap.hidden = true;
        showEmptyState(
          'Belum ada ulasan terpublikasi (siap terhubung setelah Publishable Key diisi di docs/app.js).'
        );
        return;
      }

      const sortExpr =
        reviewState.sortBy === 'highest'
          ? 'rating.desc,created_at.desc'
          : reviewState.sortBy === 'lowest'
          ? 'rating.asc,created_at.desc'
          : 'created_at.desc';

      const params = [
        'select=id,author_name,rating,comment,creator_reply,replied_at,created_at',
        `order=${encodeURIComponent(sortExpr)}`,
        `limit=${REVIEWS_PAGE_SIZE + 1}`,
        `offset=${reviewState.offset}`,
      ];
      if (reviewState.filterRating !== 'all') {
        params.push(`rating=eq.${encodeURIComponent(reviewState.filterRating)}`);
      }

      try {
        const resp = await supabaseRequest(`rest/v1/casa_reviews_public?${params.join('&')}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const rows = await resp.json();
        const list = Array.isArray(rows) ? rows : [];
        reviewState.hasMore = list.length > REVIEWS_PAGE_SIZE;
        const pageItems = list.slice(0, REVIEWS_PAGE_SIZE);
        reviewState.offset += pageItems.length;

        pageItems.forEach((item) => {
          el.reviewsList.appendChild(buildReviewCardNode(item));
        });

        if (el.reviewsList.children.length === 0) {
          showEmptyState(
            reviewState.filterRating === 'all'
              ? 'Belum ada ulasan disetujui. Jadilah yang pertama menulis ulasan!'
              : `Belum ada ulasan untuk filter ${reviewState.filterRating} ★.`
          );
        } else {
          hideEmptyState();
        }

        if (el.reviewsMoreWrap) {
          el.reviewsMoreWrap.hidden = !reviewState.hasMore;
        }
      } catch (_err) {
        if (el.reviewsList.children.length === 0) {
          showEmptyState('Ulasan sedang tidak tersedia sementara waktu.');
        }
        if (el.reviewsMoreWrap) el.reviewsMoreWrap.hidden = true;
      }
    };

    const fetchSummaryStats = async () => {
      if (!hasSupabaseConfig()) {
        renderSummaryStats(null);
        return;
      }
      try {
        const resp = await supabaseRequest('rest/v1/casa_review_stats?select=*');
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const rows = await resp.json();
        renderSummaryStats(Array.isArray(rows) && rows[0] ? rows[0] : null);
      } catch (_err) {
        renderSummaryStats(null);
      }
    };

    // Wire Star Picker (Click + Hover + Arrow Keys)
    starButtons.forEach((btn) => {
      const val = Number(btn.getAttribute('data-star-value') || 0);
      btn.addEventListener('click', () => {
        reviewState.selectedRating = val;
        syncStarPickerUI();
      });
      btn.addEventListener('mouseenter', () => syncStarPickerUI(val));
      btn.addEventListener('mouseleave', () => syncStarPickerUI());
      btn.addEventListener('keydown', (ev) => {
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          const next = Math.min(5, (reviewState.selectedRating || val) + 1);
          reviewState.selectedRating = next;
          syncStarPickerUI();
          starButtons[next - 1]?.focus();
        } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') {
          ev.preventDefault();
          const prev = Math.max(1, (reviewState.selectedRating || val) - 1);
          reviewState.selectedRating = prev;
          syncStarPickerUI();
          starButtons[prev - 1]?.focus();
        }
      });
    });

    if (el.revComment) {
      el.revComment.addEventListener('input', syncCharCount);
      syncCharCount();
    }

    // Wire Filter Pills & Sort Dropdown
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.getAttribute('data-filter-rating') || 'all';
        reviewState.filterRating = nextFilter;
        filterButtons.forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        void fetchReviewsFeed(false);
      });
    });

    if (el.reviewsSortSelect) {
      el.reviewsSortSelect.addEventListener('change', () => {
        reviewState.sortBy = el.reviewsSortSelect.value || 'newest';
        void fetchReviewsFeed(false);
      });
    }

    if (el.reviewsLoadMoreBtn) {
      el.reviewsLoadMoreBtn.addEventListener('click', () => {
        void fetchReviewsFeed(true);
      });
    }

    // Wire Review Form Submit
    if (el.reviewForm) {
      el.reviewForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (reviewState.isSubmitting) return;

        const rating = reviewState.selectedRating;
        const authorName = (el.revName?.value || '').trim();
        const comment = (el.revComment?.value || '').trim();
        const websiteHp = el.revWebsiteHp?.value || '';

        if (rating < 1 || rating > 5) {
          setStatusMessage('Pilih rating 1 sampai 5 bintang terlebih dahulu.', true);
          starButtons[0]?.focus();
          return;
        }
        if (!authorName || authorName.length > 40) {
          setStatusMessage('Nama wajib diisi (maksimal 40 karakter).', true);
          el.revName?.focus();
          return;
        }
        if (comment.length < 3 || comment.length > 500) {
          setStatusMessage('Tulis ulasan singkat (3–500 karakter).', true);
          el.revComment?.focus();
          return;
        }

        if (!hasSupabaseConfig()) {
          setStatusMessage(
            'Layanan ulasan belum aktif (Publishable Key Supabase belum dikonfigurasi).',
            true
          );
          return;
        }

        reviewState.isSubmitting = true;
        if (el.revSubmitBtn) el.revSubmitBtn.disabled = true;
        setStatusMessage('Mengirim ulasan ke antrean moderasi...');

        try {
          const perfDelta = performance.now() - reviewState.formStartPerf;
          const wallDelta = Date.now() - reviewState.formStartWall;
          const rawElapsed = Math.max(
            Number.isFinite(perfDelta) ? perfDelta : 0,
            Number.isFinite(wallDelta) ? wallDelta : 0
          );
          const elapsedMs = rawElapsed > 0 ? Math.round(rawElapsed) : 0;

          const resp = await supabaseRequest('functions/v1/submit-review', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              author_name: authorName,
              rating,
              comment,
              website_hp: websiteHp,
              elapsed_ms: elapsedMs,
            }),
          });

          const result = await resp.json().catch(() => ({}));
          if (!resp.ok) {
            setStatusMessage(
              typeof result.error === 'string'
                ? result.error
                : 'Gagal mengirim ulasan. Silakan coba lagi nanti.',
              true
            );
            return;
          }

          el.reviewForm.reset();
          reviewState.selectedRating = 0;
          reviewState.formStartPerf = performance.now();
          reviewState.formStartWall = Date.now();
          syncStarPickerUI();
          syncCharCount();
          setStatusMessage(
            'Terima kasih! Ulasan kamu sedang ditinjau moderator sebelum tayang.'
          );
        } catch (_err) {
          setStatusMessage(
            'Koneksi gagal saat mengirim ulasan. Pastikan perangkat online lalu coba lagi.',
            true
          );
        } finally {
          reviewState.isSubmitting = false;
          if (el.revSubmitBtn) el.revSubmitBtn.disabled = false;
        }
      });
    }

    syncStarPickerUI();
    void Promise.all([fetchSummaryStats(), fetchReviewsFeed(false)]);
  }

  // Boot
  initCleanNavigation();
  initVirtualMonitorControls();
  initCopyHash();
  initDownloadButtonCooldown();
  initReviewsHub();
  syncUI();
  void initSmartReleaseHub();
})();
