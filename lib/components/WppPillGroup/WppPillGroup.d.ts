import type { WppPillGroupProps } from './types.js';
/**
 * WppPillGroup - a row of `WppPill`s that share one `type` and one selection, with an optional label
 * above them.
 *
 * Each pill registers with the group (`useDescendant`), reads its `type`, `checked`, role and
 * tab index from the group's context (`context.ts`) and calls the group when it is clicked or removed.
 * The group updates its `value` and emits `wppChange` before the pill's own `wppClick` reaches its
 * listeners.
 *
 * Each type is its ARIA pattern:
 * - `single`, a radio group: one tab stop, the checked pill or the first enabled one; the arrow keys
 *   move to the next enabled pill, round the ends, and select it;
 * - `multiple`, a group of checkboxes;
 * - `display` and `draggable`, a list of list items: after a pill is removed by the keyboard, focus
 *   goes to the nearest remaining remove (or drag) icon, else to the list;
 * - `draggable`, a sortable list: dragged by the pointer (native drag and drop), or by the keyboard -
 *   Enter or Space on a drag icon grabs the pill, the arrow keys move it (round the ends), Enter, Space
 *   or Tab drop it, Escape puts it back - each step announced. The group asks the app to move it
 *   (`wppReorderList`); its drag icon keeps focus.
 *
 * `wppFocus` / `wppBlur` fire as focus enters and leaves the group, not while a pill is moved.
 *
 * API: `./types.ts`
 */
export declare const WppPillGroup: import("react").ForwardRefExoticComponent<WppPillGroupProps & import("react").RefAttributes<HTMLWppPillGroupElement>>;
