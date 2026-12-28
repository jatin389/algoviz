import { onBeforeUnmount, onMounted } from 'vue';

/** What the keyboard can drive. A subset of every category's composable. */
export interface PlaybackCommands {
  toggle: () => void;
  stepBack: () => void;
  stepForward: () => void;
  reset: () => void;
  skipToEnd: () => void;
}

export type PlaybackCommand = keyof PlaybackCommands;

/** Anything that already has its own meaning for these keys. */
const OWNS_ALL_KEYS = 'input, textarea, select, [contenteditable="true"], [role="listbox"]';
const OWNS_SPACE = 'button, a, summary, [role="button"], [role="gridcell"]';
const OWNS_ARROWS = '[role="gridcell"]';

/**
 * Which command a key press means, or null when it is not ours to handle.
 *
 * Space and the arrow keys only. Single-letter shortcuts are left out on
 * purpose: they collide with speech input and cannot be turned off, which is
 * what WCAG 2.1.4 is about.
 */
export function commandForKey(event: KeyboardEvent): PlaybackCommand | null {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return null;

  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest(OWNS_ALL_KEYS)) return null;

  switch (event.key) {
    case ' ':
      return target?.closest(OWNS_SPACE) ? null : 'toggle';
    case 'ArrowLeft':
      if (target?.closest(OWNS_ARROWS)) return null;
      return event.shiftKey ? 'reset' : 'stepBack';
    case 'ArrowRight':
      if (target?.closest(OWNS_ARROWS)) return null;
      return event.shiftKey ? 'skipToEnd' : 'stepForward';
    default:
      return null;
  }
}

/** Drive playback from the keyboard for as long as the calling component is mounted. */
export function usePlaybackKeys(commands: PlaybackCommands): void {
  function onKeydown(event: KeyboardEvent) {
    const command = commandForKey(event);
    if (command === null) return;
    // Space would otherwise page the chart off screen as it starts playing.
    event.preventDefault();
    commands[command]();
  }

  onMounted(() => window.addEventListener('keydown', onKeydown));
  onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));
}
