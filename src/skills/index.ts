import { SkillRegistry } from './registry';
import { useSkillStore } from './store';
import { registerActiveFeatures } from '../features/skillsRegistry';
import { timerSkill } from './builtin/timerSkill';
import { todoSkill } from './builtin/todoSkill';
import { mediaSkill } from './media/MediaSkill';
import { getSettingsSnapshot, type CasaEnabledModules } from '../stores/useSettingsStore';
import { stopAlarmChime } from '../utils/alarmChime';

export * from './types';
export * from './registry';
export * from './store';
export * from './builtin/timerSkill';
export * from './builtin/todoSkill';
export * from './media/MediaSkill';

let isInitialized = false;

/**
 * Dynamically mounts or tears down built-in skills to match enabledModules,
 * stopping all background setInterval timers and Tauri event listeners when disabled.
 */
export function reconcileSkillsWithModules(enabledModules: CasaEnabledModules): void {
  const store = useSkillStore.getState();

  // Music skill lifecycle
  const registeredMedia = SkillRegistry.get('core.media');
  if (registeredMedia) {
    if (enabledModules.music) {
      store.initSkill(registeredMedia);
    } else {
      store.cleanupSkill('core.media');
      store.updateSkillState('core.media', (prev: any) =>
        prev
          ? {
              ...prev,
              hasNativeMedia: false,
              isNativePlaying: false,
              song: prev.song ? { ...prev.song, isPlaying: false } : prev.song,
            }
          : prev
      );
    }
  }

  // Focus & Tasks skill lifecycle
  const registeredTimer = SkillRegistry.get('core.timer');
  const registeredTodo = SkillRegistry.get('core.todo');
  if (registeredTimer) {
    if (enabledModules.focus) {
      store.initSkill(registeredTimer);
      if (registeredTodo) store.initSkill(registeredTodo);
    } else {
      store.cleanupSkill('core.timer');
      stopAlarmChime();
      store.updateSkillState('core.timer', (prev: any) =>
        prev
          ? {
              ...prev,
              isActive: false,
              isPaused: true,
              isAlarmRinging: false,
            }
          : prev
      );
    }
  }

  store.recalculateArbitration();
}

/**
 * Initializes the Universal Skills Engine and mounts enabled built-in skills.
 */
export function initializeSkillsEngine(): void {
  if (isInitialized) return;
  isInitialized = true;

  // Register Built-in Skills via Features Registry
  registerActiveFeatures();

  // Initialize only enabled skills in reactive store
  const { enabledModules } = getSettingsSnapshot();
  const store = useSkillStore.getState();
  SkillRegistry.getAll().forEach((skill) => {
    const id = skill.manifest.id;
    if (id === 'core.media' && !enabledModules.music) return;
    if ((id === 'core.timer' || id === 'core.todo') && !enabledModules.focus) return;
    store.initSkill(skill);
  });
}
