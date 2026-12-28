// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { commandForKey } from './usePlaybackKeys';

/** Dispatch a real key press on `target` and report what it was taken to mean. */
function press(target: Element, key: string, init: KeyboardEventInit = {}) {
  let result: ReturnType<typeof commandForKey> = null;
  const listen = (event: KeyboardEvent) => (result = commandForKey(event));
  window.addEventListener('keydown', listen);
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...init }));
  window.removeEventListener('keydown', listen);
  return result;
}

function add(html: string): Element {
  document.body.innerHTML = html;
  return document.body.firstElementChild as Element;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('commandForKey', () => {
  it('maps Space and the arrows, with Shift reaching for the ends', () => {
    expect(press(document.body, ' ')).toBe('toggle');
    expect(press(document.body, 'ArrowLeft')).toBe('stepBack');
    expect(press(document.body, 'ArrowRight')).toBe('stepForward');
    expect(press(document.body, 'ArrowLeft', { shiftKey: true })).toBe('reset');
    expect(press(document.body, 'ArrowRight', { shiftKey: true })).toBe('skipToEnd');
    expect(press(document.body, 'a')).toBeNull();
  });

  it('leaves typing and sliders alone', () => {
    expect(press(add('<textarea></textarea>'), ' ')).toBeNull();
    expect(press(add('<input type="range" />'), 'ArrowRight')).toBeNull();
  });

  it('lets a focused button keep Space, but still steps with the arrows', () => {
    const button = add('<button>x</button>');
    expect(press(button, ' ')).toBeNull();
    expect(press(button, 'ArrowRight')).toBe('stepForward');
  });

  it('leaves the pathfinding grid its own keys', () => {
    const cell = add('<div role="gridcell"></div>');
    expect(press(cell, ' ')).toBeNull();
    expect(press(cell, 'ArrowRight')).toBeNull();
  });

  it('never takes a browser shortcut', () => {
    expect(press(document.body, 'ArrowLeft', { altKey: true })).toBeNull();
    expect(press(document.body, 'ArrowLeft', { metaKey: true })).toBeNull();
  });
});
