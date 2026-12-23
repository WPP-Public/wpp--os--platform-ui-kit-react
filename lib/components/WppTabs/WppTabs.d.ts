import type { WppTabsProps } from './types.js';
/**
 * WppTabs - a tab list: the `WppTab`s in its default slot, the one whose `value` is the list's
 * `value` selected, and one bar under the list that slides to the selected tab.
 *
 * The list owns the selection: a click on a tab (its `wppChangeTabControlItem`), or
 * Enter or Space on the focused tab, selects it, and every change of the selected tab - an app's new
 * `value` too - emits `wppChange`. The arrow keys, Home and End move the focus between the enabled
 * tabs (the WAI-ARIA tabs pattern with manual activation). The tabs read their `size` and whether
 * they are selected from the list (`context.ts`).
 *
 * API: `./types.ts`
 */
export declare const WppTabs: import("react").ForwardRefExoticComponent<WppTabsProps & import("react").RefAttributes<HTMLWppTabsElement>>;
