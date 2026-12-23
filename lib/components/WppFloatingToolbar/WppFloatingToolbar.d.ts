import type { WppFloatingToolbarProps } from './types.js';
/**
 * WppFloatingToolbar - a row (or column) of action buttons on a floating white surface: each an icon,
 * a text label, or both, with an optional tooltip.
 *
 * Keyboard: the toolbar is one Tab stop (a roving tabindex, through each button's
 * `ariaProps.tabIndex`); the arrow keys of its orientation move focus to the previous or next enabled
 * button, wrapping around, and Home / End to the first or last. The tab stop stays on the same action
 * when the config changes - matched by `id` when every action has one, else by position - and moves
 * off it only when it is disabled. When the focused action becomes disabled, focus moves to the
 * nearest enabled one, the previous first, with the keyboard ring only if the keyboard was last used.
 *
 * Selection: with `selectable`, a click selects that button, tracked by `id` when every
 * button has one, else by its index. It stays selected until another is clicked. A selected button
 * takes a light primary fill and a primary icon; its text keeps its colour.
 *
 * With `selectable`, each button says whether it is selected (`aria-pressed`), so screen readers
 * hear the selection the fill shows; every `ariaProps` key reaches the toolbar, not only `label` and `labelledby`; and
 * a config's errors are logged once per change in its value, not on every render.
 * There are no `part`s (no Shadow DOM, `docs/api/README.md` §2.6): each button carries its
 * config `id` on its root, so `#<id>` styles one.
 */
export declare const WppFloatingToolbar: import("react").ForwardRefExoticComponent<WppFloatingToolbarProps & import("react").RefAttributes<HTMLWppFloatingToolbarElement>>;
