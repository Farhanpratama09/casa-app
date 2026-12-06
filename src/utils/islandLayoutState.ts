import { useSyncExternalStore } from 'react';
import type { IslandMode, IslandState } from '../types/island';

export type EffectiveIslandState = 'tucked' | 'idle' | 'expanded';

export const ISLAND_DIMENSIONS = {
  TUCKED_WIDTH: 120,
  TUCKED_HEIGHT: 4,
  TUCKED_SENSOR_WIDTH: 136,
  TUCKED_SENSOR_HEIGHT: 12,
  FLOATING_TOP_OFFSET: 12,
  FLOATING_TUCKED_SENSOR_WIDTH: 140,
  FLOATING_TUCKED_SENSOR_HEIGHT: 18,
  FLOATING_PILL_HOVER_BOTTOM_MARGIN: 6,
  HOVER_TRANSITION_HYSTERESIS_MS: 240,
  IDLE_MIN_AWAKE_WIDTH: 192,
  IDLE_HUD_MIN_WIDTH: 252,
  ALARM_BANNER_WIDTH: 368,
  PRAYER_BANNER_WIDTH: 264,
  REMINDER_BANNER_WIDTH: 304,
  REMINDER_SATELLITE_MAX_WIDTH: 172,
  REMINDER_SATELLITE_HEIGHT: 38,
  REMINDER_SATELLITE_GAP: 8,
  EXPANDED_ALERT_BANNER_EXTRA_HEIGHT: 28,
  IDLE_PHYSICAL_HEIGHT: 42,
  IDLE_WINDOW_HEIGHT: 44,
  IDLE_CORNER_RADIUS: 18,
  FOCUS_PEEK_WIDTH: 436,
  FOCUS_PEEK_HEIGHT: 92,
  FOCUS_PEEK_CORNER_RADIUS: 22,
  EXPANDED_CORNER_RADIUS: 26,
  EXPANDED_MUSIC_DEFAULT_WIDTH: 500,
  EXPANDED_MUSIC_FIVE_TAB_WIDTH: 560,
  EXPANDED_MUSIC_DEFAULT_HEIGHT: 206,
  EXPANDED_MUSIC_LYRICS_WIDTH: 640,
  EXPANDED_MUSIC_LYRICS_HEIGHT: 214,
  EXPANDED_PRODUCTIVITY_WIDTH: 600,
  EXPANDED_PRODUCTIVITY_HEIGHT: 206,
  EXPANDED_CONTROL_WIDTH: 520,
  EXPANDED_CONTROL_FIVE_TAB_WIDTH: 560,
  EXPANDED_CONTROL_HEIGHT: 208,
  EXPANDED_IBADAH_WIDTH: 560,
  EXPANDED_IBADAH_HEIGHT: 206,
  EXPANDED_CALCULATOR_WIDTH: 560,
  EXPANDED_CALCULATOR_HEIGHT: 208,
  EXPANDED_CALENDAR_WIDTH: 576,
  EXPANDED_CALENDAR_HEIGHT: 228,
  EXPANDED_DROPZONE_WIDTH: 580,
  EXPANDED_DROPZONE_HEIGHT: 212,
  POST_FULLSCREEN_HOVER_COOLDOWN_MS: 450,
} as const;

export function snapEvenDimension(value: number): number {
  return Math.ceil(value / 2) * 2;
}

export interface IslandLayoutInput {
  islandState: IslandState;
  expandedMode: IslandMode;
  measuredPillWidth: number;
  isFloatingMode: boolean;
  hasHudAlert: boolean;
  isAlarmRinging: boolean;
  isPrayerAlertActive?: boolean;
  isReminderAlertActive?: boolean;
  isIbadahEnabled?: boolean;
  isCalculatorEnabled?: boolean;
  isCalendarEnabled?: boolean;
  isRestingSleep: boolean;
  isLyricsOpen: boolean;
  isFocusHoverPeek: boolean;
}

export interface EffectiveIslandLayout {
  effectiveState: EffectiveIslandState;
  width: number;
  height: number;
  topPx: number;
  hitboxTopOffset: number;
  isTucked: boolean;
  isExpandedView: boolean;
  bottomCornerRadius: number;
  topCornerRadius: number;
}

/**
 * Single source of truth deriving visual state, capsule geometry, top offset,
 * and layer flags from one unified `effectiveState` ('tucked' | 'idle' | 'expanded').
 * Prevents cross-state width/height desyncs (e.g. Mode 6 width cropped to 39px idle height).
 */
export function resolveEffectiveIslandLayout(
  input: IslandLayoutInput
): EffectiveIslandLayout {
  const isPrayerAlert = Boolean(input.isPrayerAlertActive);
  const isReminderAlert = Boolean(input.isReminderAlertActive);
  const isIbadahEnabled = Boolean(input.isIbadahEnabled);
  const isCalculatorEnabled = Boolean(input.isCalculatorEnabled);
  const isCalendarEnabled = Boolean(input.isCalendarEnabled);
  const optionalTabCount =
    (isIbadahEnabled ? 1 : 0) +
    (isCalculatorEnabled ? 1 : 0) +
    (isCalendarEnabled ? 1 : 0);
  const useWideNavWidth = isIbadahEnabled || isCalendarEnabled || optionalTabCount >= 2;
  const hasPriorityAlert = input.isAlarmRinging || isPrayerAlert || isReminderAlert;

  const effectiveState: EffectiveIslandState =
    input.islandState === 'expanded' || input.islandState === 'idle_peek'
      ? 'expanded'
      : input.islandState === 'tucked' && !input.hasHudAlert && !hasPriorityAlert
      ? 'tucked'
      : 'idle';

  const userTopOffset = input.isFloatingMode ? 12 : 0;
  const userCssTop = input.isFloatingMode ? 12 : -1;

  if (effectiveState === 'tucked') {
    return {
      effectiveState: 'tucked',
      width: snapEvenDimension(ISLAND_DIMENSIONS.TUCKED_WIDTH),
      height: ISLAND_DIMENSIONS.TUCKED_HEIGHT,
      topPx: 0,
      hitboxTopOffset: 0,
      isTucked: true,
      isExpandedView: false,
      bottomCornerRadius: 9999,
      topCornerRadius: 0,
    };
  }

  if (effectiveState === 'expanded') {
    let expandedWidth: number;
    let expandedHeight: number;
    let expandedRadius: number;

    if (input.islandState === 'idle_peek' && input.isFocusHoverPeek) {
      expandedWidth = snapEvenDimension(ISLAND_DIMENSIONS.FOCUS_PEEK_WIDTH);
      expandedHeight = ISLAND_DIMENSIONS.FOCUS_PEEK_HEIGHT;
      expandedRadius = ISLAND_DIMENSIONS.FOCUS_PEEK_CORNER_RADIUS;
    } else {
      switch (input.expandedMode) {
        case 'expanded_music':
          expandedWidth = snapEvenDimension(
            input.isLyricsOpen
              ? ISLAND_DIMENSIONS.EXPANDED_MUSIC_LYRICS_WIDTH
              : useWideNavWidth
              ? ISLAND_DIMENSIONS.EXPANDED_MUSIC_FIVE_TAB_WIDTH
              : ISLAND_DIMENSIONS.EXPANDED_MUSIC_DEFAULT_WIDTH
          );
          expandedHeight = input.isLyricsOpen
            ? ISLAND_DIMENSIONS.EXPANDED_MUSIC_LYRICS_HEIGHT
            : ISLAND_DIMENSIONS.EXPANDED_MUSIC_DEFAULT_HEIGHT;
          expandedRadius = ISLAND_DIMENSIONS.EXPANDED_CORNER_RADIUS;
          break;
        case 'expanded_control':
          expandedWidth = snapEvenDimension(
            useWideNavWidth
              ? ISLAND_DIMENSIONS.EXPANDED_CONTROL_FIVE_TAB_WIDTH
              : ISLAND_DIMENSIONS.EXPANDED_CONTROL_WIDTH
          );
          expandedHeight = ISLAND_DIMENSIONS.EXPANDED_CONTROL_HEIGHT;
          expandedRadius = ISLAND_DIMENSIONS.EXPANDED_CORNER_RADIUS;
          break;
        case 'expanded_ibadah':
          expandedWidth = snapEvenDimension(ISLAND_DIMENSIONS.EXPANDED_IBADAH_WIDTH);
          expandedHeight = ISLAND_DIMENSIONS.EXPANDED_IBADAH_HEIGHT;
          expandedRadius = ISLAND_DIMENSIONS.EXPANDED_CORNER_RADIUS;
          break;
        case 'expanded_calculator':
          expandedWidth = snapEvenDimension(ISLAND_DIMENSIONS.EXPANDED_CALCULATOR_WIDTH);
          expandedHeight = ISLAND_DIMENSIONS.EXPANDED_CALCULATOR_HEIGHT;
          expandedRadius = ISLAND_DIMENSIONS.EXPANDED_CORNER_RADIUS;
          break;
        case 'expanded_calendar':
          expandedWidth = snapEvenDimension(ISLAND_DIMENSIONS.EXPANDED_CALENDAR_WIDTH);
          expandedHeight = ISLAND_DIMENSIONS.EXPANDED_CALENDAR_HEIGHT;
          expandedRadius = ISLAND_DIMENSIONS.EXPANDED_CORNER_RADIUS;
          break;
        case 'expanded_timer':
        case 'expanded_todo':
          expandedWidth = snapEvenDimension(ISLAND_DIMENSIONS.EXPANDED_PRODUCTIVITY_WIDTH);
          expandedHeight = ISLAND_DIMENSIONS.EXPANDED_PRODUCTIVITY_HEIGHT;
          expandedRadius = ISLAND_DIMENSIONS.EXPANDED_CORNER_RADIUS;
          break;
        case 'drop_zone':
        default:
          expandedWidth = snapEvenDimension(ISLAND_DIMENSIONS.EXPANDED_DROPZONE_WIDTH);
          expandedHeight = ISLAND_DIMENSIONS.EXPANDED_DROPZONE_HEIGHT;
          expandedRadius = ISLAND_DIMENSIONS.EXPANDED_CORNER_RADIUS;
          break;
      }

      if (
        (isPrayerAlert && input.expandedMode !== 'expanded_ibadah') ||
        (!isPrayerAlert && isReminderAlert && input.expandedMode !== 'expanded_calendar')
      ) {
        expandedHeight += ISLAND_DIMENSIONS.EXPANDED_ALERT_BANNER_EXTRA_HEIGHT;
      }
    }

    return {
      effectiveState: 'expanded',
      width: expandedWidth,
      height: expandedHeight,
      topPx: userCssTop,
      hitboxTopOffset: userTopOffset,
      isTucked: false,
      isExpandedView: true,
      bottomCornerRadius: expandedRadius,
      topCornerRadius: input.isFloatingMode ? expandedRadius : 0,
    };
  }

  // effectiveState === 'idle' (includes 'idle', 'tucked_peek', and HUD/alarm/prayer/reminder wakeup while tucked)
  const safeMeasured = snapEvenDimension(Math.max(88, input.measuredPillWidth));
  const idleWidth = isPrayerAlert
    ? snapEvenDimension(Math.max(ISLAND_DIMENSIONS.PRAYER_BANNER_WIDTH, safeMeasured))
    : input.isAlarmRinging
    ? snapEvenDimension(Math.max(ISLAND_DIMENSIONS.ALARM_BANNER_WIDTH, safeMeasured))
    : isReminderAlert
    ? snapEvenDimension(Math.max(ISLAND_DIMENSIONS.REMINDER_BANNER_WIDTH, safeMeasured))
    : input.islandState === 'tucked' && input.hasHudAlert
    ? snapEvenDimension(Math.max(safeMeasured, ISLAND_DIMENSIONS.IDLE_HUD_MIN_WIDTH))
    : !input.isRestingSleep || input.hasHudAlert
    ? snapEvenDimension(Math.max(safeMeasured, ISLAND_DIMENSIONS.IDLE_MIN_AWAKE_WIDTH))
    : safeMeasured;

  return {
    effectiveState: 'idle',
    width: idleWidth,
    height: ISLAND_DIMENSIONS.IDLE_PHYSICAL_HEIGHT,
    topPx: userCssTop,
    hitboxTopOffset: userTopOffset,
    isTucked: false,
    isExpandedView: false,
    bottomCornerRadius: ISLAND_DIMENSIONS.IDLE_CORNER_RADIUS,
    topCornerRadius: input.isFloatingMode ? ISLAND_DIMENSIONS.IDLE_CORNER_RADIUS : 0,
  };
}

export interface PrimaryIslandHitboxAndSensorInput {
  capsuleW: number;
  capsuleH: number;
  isFloatingMode: boolean;
  tucked: boolean;
  isHoverPreview?: boolean;
  isAlarmRinging?: boolean;
  centerOffsetX?: number;
}

export interface PrimaryIslandHitboxAndSensorGeometry {
  hitbox: {
    center_offset_x: number;
    top_offset: number;
    width: number;
    height: number;
  };
  sensor: {
    width: number;
    height: number;
    topBridgePx: number;
    bottomPaddingPx: number;
    horizontalPaddingPx: number;
  };
  isTuckedBar: boolean;
  isCompactIdlePill: boolean;
}

/**
 * Unified Single-Source-of-Truth for primary Win32 hitbox bounds and DOM hover sensor wrapper.
 * In Floating Mode, bridges the 12px vertical top gap (`top_offset = 0`) across `tucked`,
 * `tucked_peek`, `idle`, and `idle_peek` so hovering or collapsing never hits a dead zone.
 */
export function computePrimaryIslandHitboxAndSensor(
  input: PrimaryIslandHitboxAndSensorInput
): PrimaryIslandHitboxAndSensorGeometry {
  const roundedW = Math.max(88, snapEvenDimension(input.capsuleW));
  const roundedH = Math.round(input.capsuleH);
  const isTuckedBar = input.tucked || roundedH <= ISLAND_DIMENSIONS.TUCKED_HEIGHT;
  const isCompactIdlePill = !isTuckedBar && roundedH < 120;
  const effectiveW =
    isCompactIdlePill && input.isAlarmRinging
      ? Math.max(ISLAND_DIMENSIONS.ALARM_BANNER_WIDTH, roundedW)
      : roundedW;
  const centerOffsetX = input.centerOffsetX ?? 0;

  if (!input.isFloatingMode) {
    if (isTuckedBar) {
      return {
        hitbox: {
          center_offset_x: centerOffsetX,
          top_offset: 0,
          width: ISLAND_DIMENSIONS.TUCKED_SENSOR_WIDTH,
          height: ISLAND_DIMENSIONS.TUCKED_SENSOR_HEIGHT,
        },
        sensor: {
          width: ISLAND_DIMENSIONS.TUCKED_SENSOR_WIDTH,
          height: ISLAND_DIMENSIONS.TUCKED_SENSOR_HEIGHT,
          topBridgePx: 0,
          bottomPaddingPx: 0,
          horizontalPaddingPx:
            ISLAND_DIMENSIONS.TUCKED_SENSOR_WIDTH - ISLAND_DIMENSIONS.TUCKED_WIDTH,
        },
        isTuckedBar: true,
        isCompactIdlePill: false,
      };
    }

    const hitW = isCompactIdlePill ? effectiveW + 16 : roundedW;
    const hitH = isCompactIdlePill ? roundedH + 6 : roundedH;
    return {
      hitbox: {
        center_offset_x: centerOffsetX,
        top_offset: 0,
        width: hitW,
        height: hitH,
      },
      sensor: {
        width: roundedW,
        height: roundedH,
        topBridgePx: 0,
        bottomPaddingPx: 0,
        horizontalPaddingPx: 0,
      },
      isTuckedBar: false,
      isCompactIdlePill,
    };
  }

  // Floating Mode
  if (isTuckedBar) {
    return {
      hitbox: {
        center_offset_x: centerOffsetX,
        top_offset: 0,
        width: ISLAND_DIMENSIONS.FLOATING_TUCKED_SENSOR_WIDTH,
        height: ISLAND_DIMENSIONS.FLOATING_TUCKED_SENSOR_HEIGHT,
      },
      sensor: {
        width: ISLAND_DIMENSIONS.FLOATING_TUCKED_SENSOR_WIDTH,
        height: ISLAND_DIMENSIONS.FLOATING_TUCKED_SENSOR_HEIGHT,
        topBridgePx: 0,
        bottomPaddingPx: 0,
        horizontalPaddingPx:
          ISLAND_DIMENSIONS.FLOATING_TUCKED_SENSOR_WIDTH - ISLAND_DIMENSIONS.TUCKED_WIDTH,
      },
      isTuckedBar: true,
      isCompactIdlePill: false,
    };
  }

  const topOffsetGap = ISLAND_DIMENSIONS.FLOATING_TOP_OFFSET;
  const shouldBridgeTopCorridor = isCompactIdlePill || Boolean(input.isHoverPreview);
  const horizontalPad = isCompactIdlePill ? 16 : 0;
  const bottomPad = isCompactIdlePill
    ? ISLAND_DIMENSIONS.FLOATING_PILL_HOVER_BOTTOM_MARGIN
    : 0;

  if (shouldBridgeTopCorridor) {
    const bridgedWidth = effectiveW + horizontalPad;
    const bridgedHeight = topOffsetGap + roundedH + bottomPad;
    return {
      hitbox: {
        center_offset_x: centerOffsetX,
        top_offset: 0,
        width: bridgedWidth,
        height: bridgedHeight,
      },
      sensor: {
        width: roundedW + horizontalPad,
        height: roundedH + topOffsetGap + bottomPad,
        topBridgePx: topOffsetGap,
        bottomPaddingPx: bottomPad,
        horizontalPaddingPx: horizontalPad,
      },
      isTuckedBar: false,
      isCompactIdlePill,
    };
  }

  // Locked expanded Mode 6 in Floating Mode: keep 0..11px top corridor OS click-through
  return {
    hitbox: {
      center_offset_x: centerOffsetX,
      top_offset: topOffsetGap,
      width: roundedW,
      height: roundedH,
    },
    sensor: {
      width: roundedW,
      height: roundedH + topOffsetGap,
      topBridgePx: topOffsetGap,
      bottomPaddingPx: 0,
      horizontalPaddingPx: 0,
    },
    isTuckedBar: false,
    isCompactIdlePill: false,
  };
}

export interface SearchDrawerBoundsInput {
  centerOffsetX: number;
  capsuleWidth: number;
  capsuleHeight: number;
  topOffset: number;
  podWidth?: number;
  extraPopoverHeight?: number;
  windowHeight?: number;
}

export interface SearchDrawerBoundsRect {
  center_offset_x: number;
  top_offset: number;
  width: number;
  height: number;
}

/**
 * Computes the Win32 hit-test rectangle for the Left Search Satellite Pod,
 * dynamically expanding downward when an anchored SAVE TO PLAYLIST popover protrudes
 * below the base pod height while clamping inside the native overlay window height.
 */
export function computeSearchDrawerBounds(
  input: SearchDrawerBoundsInput
): SearchDrawerBoundsRect {
  const podWidth = input.podWidth ?? 204;
  const podOffsetX = Math.round(input.capsuleWidth / 2 + 10 + podWidth / 2);
  const podHitboxTop = input.topOffset + 14;
  const baseHeight = Math.max(140, input.capsuleHeight - 14);
  const extraHeight = Math.max(0, Math.ceil(input.extraPopoverHeight ?? 0));
  const windowHeight = input.windowHeight ?? 340;
  const maxHeight = Math.max(baseHeight, windowHeight - podHitboxTop - 2);

  return {
    center_offset_x: input.centerOffsetX - podOffsetX,
    top_offset: podHitboxTop,
    width: podWidth,
    height: Math.min(maxHeight, baseHeight + extraHeight),
  };
}

export interface ReminderSatelliteBoundsInput {
  centerOffsetX: number;
  capsuleWidth: number;
  satelliteWidth: number;
  isFloatingMode: boolean;
}

/**
 * Computes the Win32 hit-test rectangle for the detached <= 5m Reminder Satellite Pill
 * anchored 8px to the right of the primary idle capsule.
 */
export function computeReminderSatelliteBounds(
  input: ReminderSatelliteBoundsInput
): SearchDrawerBoundsRect {
  const width = Math.min(
    ISLAND_DIMENSIONS.REMINDER_SATELLITE_MAX_WIDTH,
    Math.max(72, snapEvenDimension(input.satelliteWidth))
  );
  const height = ISLAND_DIMENSIONS.REMINDER_SATELLITE_HEIGHT;
  const offsetX = Math.round(
    input.capsuleWidth / 2 + ISLAND_DIMENSIONS.REMINDER_SATELLITE_GAP + width / 2
  );
  const topOffset = input.isFloatingMode
    ? ISLAND_DIMENSIONS.FLOATING_TOP_OFFSET + 1
    : 1;

  return {
    center_offset_x: input.centerOffsetX + offsetX,
    top_offset: topOffset,
    width,
    height: height + 2,
  };
}

let searchDrawerExtraHeightPx = 0;
const searchDrawerListeners = new Set<() => void>();

export function setSearchDrawerExtraHeight(extraHeightPx: number): void {
  const normalized = Math.max(0, Math.min(180, Math.ceil(extraHeightPx)));
  if (normalized === searchDrawerExtraHeightPx) return;
  searchDrawerExtraHeightPx = normalized;
  searchDrawerListeners.forEach((listener) => listener());
}

export function getSearchDrawerExtraHeight(): number {
  return searchDrawerExtraHeightPx;
}

function subscribeSearchDrawerExtraHeight(listener: () => void): () => void {
  searchDrawerListeners.add(listener);
  return () => {
    searchDrawerListeners.delete(listener);
  };
}

export function useSearchDrawerExtraHeight(): number {
  return useSyncExternalStore(
    subscribeSearchDrawerExtraHeight,
    getSearchDrawerExtraHeight,
    getSearchDrawerExtraHeight
  );
}
