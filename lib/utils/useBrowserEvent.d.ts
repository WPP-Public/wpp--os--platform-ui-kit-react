import { type RefObject } from 'react';
/**
 * Listens for the browser's own `type` event on the element `ref` points at: a `focus` / `blur`
 * listener on the element.
 *
 * For an event whose detail is the browser's event, where React's handler gets another one: React's
 * `onFocus` / `onBlur` listen for `focusin` / `focusout` (they bubble), so their `event.nativeEvent` is
 * a `focusin` where the `wppFocus` detail is a `focus` (`component-conventions` §3).
 *
 * The listener is attached again after each render, so it follows the element when it is replaced,
 * and always calls the latest `handler`. `capture`: a root hears its descendants' `focus` too.
 */
export declare function useBrowserEvent<K extends keyof HTMLElementEventMap>(ref: RefObject<HTMLElement | null>, type: K, handler: (event: HTMLElementEventMap[K]) => void, options?: {
    capture?: boolean;
}): void;
