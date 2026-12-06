/**
 * useSettingsStore.ts
 * Centralized Singleton Store for CASA Phase 8.0 Settings.
 *
 * Uses React `useSyncExternalStore` + `localStorage` (`casa_settings_v1`) so
 * theme CSS variables, placement, interaction rules, audio, and system toggles
 * apply instantaneously in real-time across all components without reload.
 */

import { useCallback, useSyncExternalStore } from 'react';
import { emit, listen } from '@tauri-apps/api/event';

export const SETTINGS_STORAGE_KEY = 'casa_settings_v1';
export const SETTINGS_UPDATED_EVENT = 'casa://settings-updated';

export type CasaThemeId = 'default' | 'monochrome' | 'colorblind';
export type CasaPlacementMode = 'docked' | 'floating';
export type CasaHorizontalAlign = 'left' | 'center' | 'right';
export type CasaHoverDelayMs = 0 | 300 | -1;
export type CasaIdlePillStyle = 'eyes' | 'clock';
export type CasaFullscreenBehavior = 'smart-tuck' | 'total-hide' | 'always-visible';
export type CasaPlayerRegion = 'auto' | 'ID' | 'US' | 'KR' | 'JP';
export type ToggleableModuleId =
  | 'music'
  | 'focus'
  | 'dropZone'
  | 'ibadah'
  | 'calculator'
  | 'calendar';

export const TOGGLEABLE_MODULE_IDS: readonly ToggleableModuleId[] = [
  'music',
  'focus',
  'dropZone',
  'ibadah',
  'calculator',
  'calendar',
];

export type CasaModuleKey = ToggleableModuleId | 'controlCenter';

export interface CasaEnabledModules {
  music: boolean;
  focus: boolean;
  dropZone: boolean;
  ibadah: boolean;
  calculator: boolean;
  calendar: boolean;
  controlCenter: boolean;
}

export type ControlQuickSlotId = 'wifi' | 'bluetooth' | 'awake' | 'mute';

export const DEFAULT_QUICK_CONTROL_SLOTS: ControlQuickSlotId[] = [
  'wifi',
  'bluetooth',
  'awake',
  'mute',
];

export type QuickMinimizeShortcutPreset =
  | 'Ctrl+Alt+Space'
  | 'Alt+Shift+Space'
  | 'Ctrl+Shift+H'
  | 'Alt+Shift+C'
  | 'Alt+Space';

export const QUICK_MINIMIZE_SHORTCUT_PRESETS: readonly QuickMinimizeShortcutPreset[] = [
  'Ctrl+Alt+Space',
  'Alt+Shift+Space',
  'Ctrl+Shift+H',
  'Alt+Shift+C',
  'Alt+Space',
];

export interface CustomAlarmMetadata {
  fileName: string;
  durationSeconds: number;
  updatedAt: number;
}

export type IbadahLocationMode = 'auto' | 'manual';
export type IbadahCalculationMethod =
  | 'auto'
  | 'kemenag'
  | 'jakim'
  | 'muis'
  | 'umm_al_qura'
  | 'mwl'
  | 'isna'
  | 'egyptian'
  | 'karachi';
export type IbadahMadhab = 'shafi' | 'hanafi';
export type IbadahAudioMode = 'adzan' | 'chime' | 'visual';

export interface IbadahOffsets {
  fajr: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
}

export interface IbadahSettings {
  enabled: boolean;
  locationMode: IbadahLocationMode;
  city: string;
  region: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  method: IbadahCalculationMethod;
  madhab: IbadahMadhab;
  offsets: IbadahOffsets;
  audioMode: IbadahAudioMode;
}

export interface CasaSettings {
  theme: CasaThemeId;
  placementMode: CasaPlacementMode;
  horizontalAlign: CasaHorizontalAlign;
  idlePillStyle: CasaIdlePillStyle;
  hoverDelayMs: CasaHoverDelayMs;
  autoTuckIdle: boolean;
  fullscreenBehavior: CasaFullscreenBehavior;
  alarmVolume: number;
  autoStartNextCycle: boolean;
  customAlarmMeta: CustomAlarmMetadata | null;
  launchAtStartup: boolean;
  playerRegion: CasaPlayerRegion;
  calculatorEnabled: boolean;
  calendarEnabled: boolean;
  ibadah: IbadahSettings;
  enabledModules: CasaEnabledModules;
  hiddenNavModules: Partial<Record<ToggleableModuleId, boolean>>;
  quickControlSlots: ControlQuickSlotId[];
  showControlModuleBar: boolean;
  quickMinimizeShortcutEnabled: boolean;
  quickMinimizeShortcut: string;
}

export interface CasaThemePalette {
  timer: string;
  timerGlow: string;
  rest: string;
  volume: string;
  brightness: string;
  cpu: string;
  ram: string;
  awake: string;
  awakeGlow: string;
  danger: string;
  dangerGlow: string;
  wifi: string;
  bluetooth: string;
  ibadah: string;
  ibadahGlow: string;
  capsuleBorder: string;
  batteryNormal: string;
  batteryLow: string;
  batteryCritical: string;
  batteryBolt: string;
}

export const CASA_THEME_PALETTES: Record<CasaThemeId, CasaThemePalette> = {
  default: {
    timer: '#F59E0B',
    timerGlow: 'rgba(245, 158, 11, 0.35)',
    rest: '#10B981',
    volume: '#38BDF8',
    brightness: '#FACC15',
    cpu: '#E879F9',
    ram: '#A855F7',
    awake: '#F59E0B',
    awakeGlow: 'rgba(245, 158, 11, 0.16)',
    danger: '#F43F5E',
    dangerGlow: 'rgba(244, 63, 94, 0.16)',
    wifi: '#2DD4BF',
    bluetooth: '#6366F1',
    ibadah: '#E4E4E7',
    ibadahGlow: 'rgba(255, 255, 255, 0.18)',
    capsuleBorder: 'rgba(255, 255, 255, 0.11)',
    batteryNormal: '#22c55e',
    batteryLow: '#f59e0b',
    batteryCritical: '#ef4444',
    batteryBolt: '#facc15',
  },
  monochrome: {
    timer: '#FFFFFF',
    timerGlow: 'rgba(255, 255, 255, 0.28)',
    rest: '#D4D4D8',
    volume: '#E4E4E7',
    brightness: '#D4D4D8',
    cpu: '#FFFFFF',
    ram: '#A1A1AA',
    awake: '#FFFFFF',
    awakeGlow: 'rgba(255, 255, 255, 0.14)',
    danger: '#F4F4F5',
    dangerGlow: 'rgba(244, 244, 245, 0.18)',
    wifi: '#FFFFFF',
    bluetooth: '#D4D4D8',
    ibadah: '#FFFFFF',
    ibadahGlow: 'rgba(255, 255, 255, 0.24)',
    capsuleBorder: 'rgba(255, 255, 255, 0.16)',
    batteryNormal: '#FFFFFF',
    batteryLow: '#D4D4D8',
    batteryCritical: '#F4F4F5',
    batteryBolt: '#FFFFFF',
  },
  colorblind: {
    timer: '#38BDF8',
    timerGlow: 'rgba(56, 189, 248, 0.35)',
    rest: '#0284C7',
    volume: '#0284C7',
    brightness: '#FDE047',
    cpu: '#38BDF8',
    ram: '#1D4ED8',
    awake: '#F59E0B',
    awakeGlow: 'rgba(245, 158, 11, 0.18)',
    danger: '#EA580C',
    dangerGlow: 'rgba(234, 88, 12, 0.20)',
    wifi: '#38BDF8',
    bluetooth: '#1D4ED8',
    ibadah: '#38BDF8',
    ibadahGlow: 'rgba(56, 189, 248, 0.24)',
    capsuleBorder: 'rgba(255, 255, 255, 0.13)',
    batteryNormal: '#38BDF8',
    batteryLow: '#FDE047',
    batteryCritical: '#EA580C',
    batteryBolt: '#FDE047',
  },
};

export const DEFAULT_IBADAH_SETTINGS: IbadahSettings = {
  enabled: false,
  locationMode: 'auto',
  city: 'Jakarta',
  region: 'DKI Jakarta',
  countryCode: 'ID',
  latitude: -6.2088,
  longitude: 106.8456,
  method: 'auto',
  madhab: 'shafi',
  offsets: {
    fajr: 0,
    dhuhr: 0,
    asr: 0,
    maghrib: 0,
    isha: 0,
  },
  audioMode: 'adzan',
};

export const DEFAULT_ENABLED_MODULES: CasaEnabledModules = {
  music: true,
  focus: true,
  dropZone: true,
  ibadah: DEFAULT_IBADAH_SETTINGS.enabled,
  calculator: true,
  calendar: true,
  controlCenter: true,
};

export const DEFAULT_CASA_SETTINGS: CasaSettings = {
  theme: 'default',
  placementMode: 'docked',
  horizontalAlign: 'center',
  idlePillStyle: 'eyes',
  hoverDelayMs: 0,
  autoTuckIdle: false,
  fullscreenBehavior: 'smart-tuck',
  alarmVolume: 80,
  autoStartNextCycle: false,
  customAlarmMeta: null,
  launchAtStartup: false,
  playerRegion: 'auto',
  calculatorEnabled: true,
  calendarEnabled: true,
  ibadah: DEFAULT_IBADAH_SETTINGS,
  enabledModules: DEFAULT_ENABLED_MODULES,
  hiddenNavModules: {},
  quickControlSlots: DEFAULT_QUICK_CONTROL_SLOTS,
  showControlModuleBar: true,
  quickMinimizeShortcutEnabled: true,
  quickMinimizeShortcut: 'Ctrl+Alt+Space',
};

const VALID_IBADAH_METHODS = new Set<IbadahCalculationMethod>([
  'auto',
  'kemenag',
  'jakim',
  'muis',
  'umm_al_qura',
  'mwl',
  'isna',
  'egyptian',
  'karachi',
]);

function clampPrayerOffset(val: unknown): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return 0;
  return Math.max(-60, Math.min(60, Math.round(val)));
}

function sanitizeIbadahSettings(raw: unknown): IbadahSettings {
  const input = raw && typeof raw === 'object' ? (raw as Partial<IbadahSettings>) : {};
  const rawOffsets =
    input.offsets && typeof input.offsets === 'object'
      ? (input.offsets as Partial<IbadahOffsets>)
      : {};

  const locationMode: IbadahLocationMode =
    input.locationMode === 'manual' || input.locationMode === 'auto'
      ? input.locationMode
      : DEFAULT_IBADAH_SETTINGS.locationMode;

  const method: IbadahCalculationMethod =
    typeof input.method === 'string' &&
    VALID_IBADAH_METHODS.has(input.method as IbadahCalculationMethod)
      ? (input.method as IbadahCalculationMethod)
      : DEFAULT_IBADAH_SETTINGS.method;

  const madhab: IbadahMadhab =
    input.madhab === 'hanafi' || input.madhab === 'shafi'
      ? input.madhab
      : DEFAULT_IBADAH_SETTINGS.madhab;

  const audioMode: IbadahAudioMode =
    input.audioMode === 'adzan' || input.audioMode === 'chime' || input.audioMode === 'visual'
      ? input.audioMode
      : DEFAULT_IBADAH_SETTINGS.audioMode;

  const latitude =
    typeof input.latitude === 'number' &&
    Number.isFinite(input.latitude) &&
    input.latitude >= -90 &&
    input.latitude <= 90
      ? input.latitude
      : DEFAULT_IBADAH_SETTINGS.latitude;

  const longitude =
    typeof input.longitude === 'number' &&
    Number.isFinite(input.longitude) &&
    input.longitude >= -180 &&
    input.longitude <= 180
      ? input.longitude
      : DEFAULT_IBADAH_SETTINGS.longitude;

  const city =
    typeof input.city === 'string' && input.city.trim().length > 0
      ? input.city.trim().slice(0, 80)
      : DEFAULT_IBADAH_SETTINGS.city;

  const region =
    typeof input.region === 'string' ? input.region.trim().slice(0, 80) : DEFAULT_IBADAH_SETTINGS.region;

  const countryCode =
    typeof input.countryCode === 'string' && input.countryCode.trim().length > 0
      ? input.countryCode.trim().toUpperCase().slice(0, 4)
      : DEFAULT_IBADAH_SETTINGS.countryCode;

  return {
    enabled:
      typeof input.enabled === 'boolean' ? input.enabled : DEFAULT_IBADAH_SETTINGS.enabled,
    locationMode,
    city,
    region,
    countryCode,
    latitude,
    longitude,
    method,
    madhab,
    offsets: {
      fajr: clampPrayerOffset(rawOffsets.fajr),
      dhuhr: clampPrayerOffset(rawOffsets.dhuhr),
      asr: clampPrayerOffset(rawOffsets.asr),
      maghrib: clampPrayerOffset(rawOffsets.maghrib),
      isha: clampPrayerOffset(rawOffsets.isha),
    },
    audioMode,
  };
}

const VALID_QUICK_SLOTS = new Set<ControlQuickSlotId>(['wifi', 'bluetooth', 'awake', 'mute']);
const VALID_SHORTCUT_PRESETS = new Set<string>(QUICK_MINIMIZE_SHORTCUT_PRESETS);

function sanitizeQuickControlSlots(raw: unknown): ControlQuickSlotId[] {
  if (!Array.isArray(raw)) {
    return [...DEFAULT_QUICK_CONTROL_SLOTS];
  }
  const unique: ControlQuickSlotId[] = [];
  for (const item of raw) {
    if (
      typeof item === 'string' &&
      VALID_QUICK_SLOTS.has(item as ControlQuickSlotId) &&
      !unique.includes(item as ControlQuickSlotId)
    ) {
      unique.push(item as ControlQuickSlotId);
    }
    if (unique.length >= 4) break;
  }
  return unique.length >= 2 ? unique : [...DEFAULT_QUICK_CONTROL_SLOTS];
}

function sanitizeEnabledModules(
  rawModules: unknown,
  legacyIbadahEnabled: boolean,
  legacyCalculatorEnabled: boolean,
  legacyCalendarEnabled: boolean
): CasaEnabledModules {
  const m =
    rawModules && typeof rawModules === 'object'
      ? (rawModules as Partial<CasaEnabledModules>)
      : {};

  const next: CasaEnabledModules = {
    music: typeof m.music === 'boolean' ? m.music : DEFAULT_ENABLED_MODULES.music,
    focus: typeof m.focus === 'boolean' ? m.focus : DEFAULT_ENABLED_MODULES.focus,
    dropZone: typeof m.dropZone === 'boolean' ? m.dropZone : DEFAULT_ENABLED_MODULES.dropZone,
    ibadah: typeof m.ibadah === 'boolean' ? m.ibadah : legacyIbadahEnabled,
    calculator: typeof m.calculator === 'boolean' ? m.calculator : legacyCalculatorEnabled,
    calendar: typeof m.calendar === 'boolean' ? m.calendar : legacyCalendarEnabled,
    controlCenter:
      typeof m.controlCenter === 'boolean'
        ? m.controlCenter
        : DEFAULT_ENABLED_MODULES.controlCenter,
  };

  // Guard: guarantee at least 1 module stays active so Settings & Mode 6 are never unreachable
  const anyActive = Object.values(next).some(Boolean);
  if (!anyActive) {
    next.controlCenter = true;
  }
  return next;
}

function sanitizeHiddenNavModules(
  rawHidden: unknown,
  enabledModules: CasaEnabledModules
): Partial<Record<ToggleableModuleId, boolean>> {
  if (!rawHidden || typeof rawHidden !== 'object') {
    return {};
  }
  const input = rawHidden as Partial<Record<ToggleableModuleId, unknown>>;
  const next: Partial<Record<ToggleableModuleId, boolean>> = {};
  for (const id of TOGGLEABLE_MODULE_IDS) {
    // Only preserve hidden state for currently enabled modules; turning a module off resets it to visible on re-enable
    if (enabledModules[id] && input[id] === true) {
      next[id] = true;
    }
  }
  return next;
}

function sanitizeSettings(raw: unknown): CasaSettings {
  const input = raw && typeof raw === 'object' ? (raw as Partial<CasaSettings>) : {};

  const theme: CasaThemeId =
    input.theme === 'monochrome' || input.theme === 'colorblind' || input.theme === 'default'
      ? input.theme
      : DEFAULT_CASA_SETTINGS.theme;

  const placementMode: CasaPlacementMode =
    input.placementMode === 'floating' || input.placementMode === 'docked'
      ? input.placementMode
      : DEFAULT_CASA_SETTINGS.placementMode;

  const horizontalAlign: CasaHorizontalAlign =
    input.horizontalAlign === 'left' ||
    input.horizontalAlign === 'right' ||
    input.horizontalAlign === 'center'
      ? input.horizontalAlign
      : DEFAULT_CASA_SETTINGS.horizontalAlign;

  const idlePillStyle: CasaIdlePillStyle =
    input.idlePillStyle === 'clock' || input.idlePillStyle === 'eyes'
      ? input.idlePillStyle
      : DEFAULT_CASA_SETTINGS.idlePillStyle;

  const hoverDelayMs: CasaHoverDelayMs =
    input.hoverDelayMs === 0 || input.hoverDelayMs === 300 || input.hoverDelayMs === -1
      ? input.hoverDelayMs
      : DEFAULT_CASA_SETTINGS.hoverDelayMs;

  const fullscreenBehavior: CasaFullscreenBehavior =
    input.fullscreenBehavior === 'smart-tuck' ||
    input.fullscreenBehavior === 'total-hide' ||
    input.fullscreenBehavior === 'always-visible'
      ? input.fullscreenBehavior
      : DEFAULT_CASA_SETTINGS.fullscreenBehavior;

  const playerRegion: CasaPlayerRegion =
    input.playerRegion === 'auto' ||
    input.playerRegion === 'ID' ||
    input.playerRegion === 'US' ||
    input.playerRegion === 'KR' ||
    input.playerRegion === 'JP'
      ? input.playerRegion
      : DEFAULT_CASA_SETTINGS.playerRegion;

  const alarmVolume =
    typeof input.alarmVolume === 'number' && !Number.isNaN(input.alarmVolume)
      ? Math.max(0, Math.min(100, Math.round(input.alarmVolume)))
      : DEFAULT_CASA_SETTINGS.alarmVolume;

  const customAlarmMeta =
    input.customAlarmMeta &&
    typeof input.customAlarmMeta === 'object' &&
    typeof input.customAlarmMeta.fileName === 'string' &&
    typeof input.customAlarmMeta.durationSeconds === 'number'
      ? {
          fileName: input.customAlarmMeta.fileName,
          durationSeconds: Math.max(0.1, Math.min(15, input.customAlarmMeta.durationSeconds)),
          updatedAt:
            typeof input.customAlarmMeta.updatedAt === 'number'
              ? input.customAlarmMeta.updatedAt
              : Date.now(),
        }
      : null;

  const sanitizedIbadah = sanitizeIbadahSettings(input.ibadah);
  const legacyCalculatorEnabled =
    typeof input.calculatorEnabled === 'boolean'
      ? input.calculatorEnabled
      : DEFAULT_CASA_SETTINGS.calculatorEnabled;
  const legacyCalendarEnabled =
    typeof input.calendarEnabled === 'boolean'
      ? input.calendarEnabled
      : DEFAULT_CASA_SETTINGS.calendarEnabled;

  const enabledModules = sanitizeEnabledModules(
    input.enabledModules,
    sanitizedIbadah.enabled,
    legacyCalculatorEnabled,
    legacyCalendarEnabled
  );

  const syncedIbadah: IbadahSettings = {
    ...sanitizedIbadah,
    enabled: enabledModules.ibadah,
  };

  const hiddenNavModules = sanitizeHiddenNavModules(input.hiddenNavModules, enabledModules);
  const quickControlSlots = sanitizeQuickControlSlots(input.quickControlSlots);
  const showControlModuleBar =
    typeof input.showControlModuleBar === 'boolean'
      ? input.showControlModuleBar
      : DEFAULT_CASA_SETTINGS.showControlModuleBar;
  const quickMinimizeShortcutEnabled =
    typeof input.quickMinimizeShortcutEnabled === 'boolean'
      ? input.quickMinimizeShortcutEnabled
      : DEFAULT_CASA_SETTINGS.quickMinimizeShortcutEnabled;
  const quickMinimizeShortcut =
    typeof input.quickMinimizeShortcut === 'string' &&
    VALID_SHORTCUT_PRESETS.has(input.quickMinimizeShortcut)
      ? input.quickMinimizeShortcut
      : DEFAULT_CASA_SETTINGS.quickMinimizeShortcut;

  return {
    theme,
    placementMode,
    horizontalAlign,
    idlePillStyle,
    hoverDelayMs,
    autoTuckIdle:
      typeof input.autoTuckIdle === 'boolean'
        ? input.autoTuckIdle
        : DEFAULT_CASA_SETTINGS.autoTuckIdle,
    fullscreenBehavior,
    alarmVolume,
    autoStartNextCycle:
      typeof input.autoStartNextCycle === 'boolean'
        ? input.autoStartNextCycle
        : DEFAULT_CASA_SETTINGS.autoStartNextCycle,
    customAlarmMeta,
    launchAtStartup:
      typeof input.launchAtStartup === 'boolean'
        ? input.launchAtStartup
        : DEFAULT_CASA_SETTINGS.launchAtStartup,
    playerRegion,
    calculatorEnabled: enabledModules.calculator,
    calendarEnabled: enabledModules.calendar,
    ibadah: syncedIbadah,
    enabledModules,
    hiddenNavModules,
    quickControlSlots,
    showControlModuleBar,
    quickMinimizeShortcutEnabled,
    quickMinimizeShortcut,
  };
}

export function applyThemeCssVariables(theme: CasaThemeId): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const palette = CASA_THEME_PALETTES[theme] || CASA_THEME_PALETTES.default;
  root.setAttribute('data-casa-theme', theme);
  root.style.setProperty('--casa-timer', palette.timer);
  root.style.setProperty('--casa-timer-glow', palette.timerGlow);
  root.style.setProperty('--casa-rest', palette.rest);
  root.style.setProperty('--casa-volume', palette.volume);
  root.style.setProperty('--casa-brightness', palette.brightness);
  root.style.setProperty('--casa-cpu', palette.cpu);
  root.style.setProperty('--casa-ram', palette.ram);
  root.style.setProperty('--casa-awake', palette.awake);
  root.style.setProperty('--casa-awake-glow', palette.awakeGlow);
  root.style.setProperty('--casa-danger', palette.danger);
  root.style.setProperty('--casa-danger-glow', palette.dangerGlow);
  root.style.setProperty('--casa-wifi', palette.wifi);
  root.style.setProperty('--casa-bluetooth', palette.bluetooth);
  root.style.setProperty('--casa-ibadah', palette.ibadah);
  root.style.setProperty('--casa-ibadah-glow', palette.ibadahGlow);
  root.style.setProperty('--casa-capsule-border', palette.capsuleBorder);
}

function parseSettingsJson(raw: string | null): CasaSettings {
  if (!raw) {
    return DEFAULT_CASA_SETTINGS;
  }
  try {
    return sanitizeSettings(JSON.parse(raw));
  } catch {
    return DEFAULT_CASA_SETTINGS;
  }
}

function loadInitialSettings(): CasaSettings {
  if (typeof window === 'undefined') {
    return DEFAULT_CASA_SETTINGS;
  }
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    const parsed = parseSettingsJson(raw);
    applyThemeCssVariables(parsed.theme);
    return parsed;
  } catch {
    applyThemeCssVariables(DEFAULT_CASA_SETTINGS.theme);
    return DEFAULT_CASA_SETTINGS;
  }
}

let currentSettings: CasaSettings = loadInitialSettings();
let lastSerializedSettings = JSON.stringify(currentSettings);
const listeners = new Set<() => void>();

function applyRemoteSettings(next: CasaSettings): void {
  const serialized = JSON.stringify(next);
  if (serialized === lastSerializedSettings) {
    return;
  }
  lastSerializedSettings = serialized;
  currentSettings = next;
  applyThemeCssVariables(next.theme);
  listeners.forEach((fn) => fn());
}

// Cross-window real-time sync: when "settings" window updates localStorage,
// WebView2 fires `storage` event AND Tauri broadcasts `casa://settings-updated`
// so main window theme CSS vars, layout, hitboxes, and Ibadah scheduler update deterministically.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event: StorageEvent) => {
    if (event.key !== null && event.key !== SETTINGS_STORAGE_KEY) {
      return;
    }
    const raw =
      event.key === null
        ? window.localStorage.getItem(SETTINGS_STORAGE_KEY)
        : event.newValue;
    applyRemoteSettings(parseSettingsJson(raw));
  });

  if ('__TAURI_INTERNALS__' in window) {
    void listen<unknown>(SETTINGS_UPDATED_EVENT, (event) => {
      applyRemoteSettings(sanitizeSettings(event.payload));
    }).catch(() => {});
  }
}

function persistAndNotify(next: CasaSettings): void {
  const serialized = JSON.stringify(next);
  lastSerializedSettings = serialized;
  currentSettings = next;
  applyThemeCssVariables(next.theme);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, serialized);
    } catch (err) {
      console.warn('[useSettingsStore] Failed to persist settings:', err);
    }
    if ('__TAURI_INTERNALS__' in window) {
      void emit(SETTINGS_UPDATED_EVENT, next).catch(() => {});
    }
  }
  listeners.forEach((fn) => fn());
}

export function getSettingsSnapshot(): CasaSettings {
  return currentSettings;
}

export function updateSettings(
  patchOrFn: Partial<CasaSettings> | ((prev: CasaSettings) => CasaSettings)
): CasaSettings {
  const prev = currentSettings;
  const nextRaw =
    typeof patchOrFn === 'function'
      ? patchOrFn(prev)
      : { ...prev, ...patchOrFn };

  // Keep legacy module flags (ibadah.enabled, calculatorEnabled, calendarEnabled) and
  // enabledModules bidirectionally synchronized regardless of which field a caller updated.
  const modulesChanged =
    nextRaw.enabledModules && nextRaw.enabledModules !== prev.enabledModules;
  const mergedModules: CasaEnabledModules = {
    ...prev.enabledModules,
    ...(nextRaw.enabledModules || {}),
  };
  if (!modulesChanged) {
    if (nextRaw.ibadah && nextRaw.ibadah.enabled !== prev.ibadah.enabled) {
      mergedModules.ibadah = nextRaw.ibadah.enabled;
    }
    if (
      typeof nextRaw.calculatorEnabled === 'boolean' &&
      nextRaw.calculatorEnabled !== prev.calculatorEnabled
    ) {
      mergedModules.calculator = nextRaw.calculatorEnabled;
    }
    if (
      typeof nextRaw.calendarEnabled === 'boolean' &&
      nextRaw.calendarEnabled !== prev.calendarEnabled
    ) {
      mergedModules.calendar = nextRaw.calendarEnabled;
    }
  }

  // Reset hiddenNavModules[id] to false whenever a module is disabled or re-enabled in Settings
  const nextHiddenRaw: Partial<Record<ToggleableModuleId, boolean>> = {
    ...(nextRaw.hiddenNavModules || {}),
  };
  for (const id of TOGGLEABLE_MODULE_IDS) {
    if (!mergedModules[id] || (!prev.enabledModules[id] && mergedModules[id])) {
      delete nextHiddenRaw[id];
    }
  }

  const sanitized = sanitizeSettings({
    ...nextRaw,
    enabledModules: mergedModules,
    hiddenNavModules: nextHiddenRaw,
  });
  persistAndNotify(sanitized);
  return sanitized;
}

export function resetAllSettings(preserveCustomAlarmMeta = true): CasaSettings {
  const next = sanitizeSettings({
    ...DEFAULT_CASA_SETTINGS,
    customAlarmMeta: preserveCustomAlarmMeta ? currentSettings.customAlarmMeta : null,
  });
  persistAndNotify(next);
  return next;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSettingsStore() {
  const settings = useSyncExternalStore(
    subscribe,
    getSettingsSnapshot,
    () => DEFAULT_CASA_SETTINGS
  );

  const setSettings = useCallback(
    (patchOrFn: Partial<CasaSettings> | ((prev: CasaSettings) => CasaSettings)) => {
      return updateSettings(patchOrFn);
    },
    []
  );

  const resetSettings = useCallback((preserveCustomAlarmMeta = true) => {
    return resetAllSettings(preserveCustomAlarmMeta);
  }, []);

  return {
    settings,
    palette: CASA_THEME_PALETTES[settings.theme] || CASA_THEME_PALETTES.default,
    updateSettings: setSettings,
    resetSettings,
  };
}
