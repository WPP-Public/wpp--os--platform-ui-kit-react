import type { TopNavStickyButtonItem, TopNavStickyLocales } from './types.js';
/** Every `variant`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const TOP_NAV_STICKY_VARIANTS: readonly ["small", "medium", "with-tabs"];
/** Every `tabSize`, checked against the prop's type both ways. */
export declare const TOP_NAV_STICKY_TAB_SIZES: readonly ["sm", "md"];
/** `scrollTreshold`'s default: the window scrolls this many px before the bar slides in. */
export declare const DEFAULT_SCROLL_TRESHOLD = 200;
/** How many buttons of each kind `buttons` may hold, and the error for one too many. */
export declare const MAXIMUM_PRIMARY_BUTTONS = 1;
export declare const MAXIMUM_SECONDARY_BUTTONS = 2;
export declare const MAXIMUM_ACTION_BUTTONS = 1;
export declare const MULTIPLE_PRIMARY_BUTTONS_ERROR = "Only one primary button allowed in the sticky bar.";
export declare const TOO_MANY_SECONDARY_BUTTONS_ERROR = "Only 2 secondary buttons allowed in the sticky bar.";
export declare const MULTIPLE_ACTION_BUTTONS_ERROR = "Only one action button allowed in the sticky bar.";
/**
 * The four places in the button row, left to right: the action button, the second and the first
 * secondary button, the primary button - whatever order `buttons` lists them in.
 */
export declare const INITIAL_BUTTONS_LIST_VALUE: readonly (TopNavStickyButtonItem | null)[];
/** The texts it gives screen readers, which `locales` overrides key by key (this library's addition). */
export declare const TOP_NAV_STICKY_LOCALES_DEFAULTS: TopNavStickyLocales;
