import type { WppTabProps } from './types.js';
/**
 * WppTab - one tab of a tab bar: a label, with an optional icon before it and a counter after it.
 *
 * The root itself is the tab: `role="tab"`, focusable, with a roving `tabindex`
 * (only the active, enabled tab is in the tab order), `aria-selected` and the tab's `value` as its
 * `id`. Selecting is the parent's job: a click only emits `wppChangeTabControlItem`, and the arrow,
 * Enter and Space keys belong to the tab list (`WppTabs`), so here Enter and Space only
 * show the pressed look while held.
 *
 * API: `./types.ts`
 */
export declare const WppTab: import("react").ForwardRefExoticComponent<WppTabProps & import("react").RefAttributes<HTMLWppTabElement>>;
