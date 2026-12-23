import type { TopNavStickyButtonItem, WppTopNavStickyProps } from './types.js';
/**
 * The button row: the action button first, then the second and the first secondary button, the
 * primary button last. One too many of a kind throws an error, which the component logs (below).
 */
export declare function arrangeButtons(buttons: TopNavStickyButtonItem[]): (TopNavStickyButtonItem | null)[];
/**
 * WppTopNavSticky - a bar fixed to the top of the window that slides in once the window has scrolled
 * past `scrollTreshold`, below the app's header (`offsetFromTop`), with a back button, the title and,
 * by `variant`, the buttons, a `content` row or the tabs.
 *
 * The bar is hidden (above the window) until the first window scroll decides it,
 * and its classes say which: `wpp-` before, then `wpp-visible` / `wpp-invisible`.
 *
 * API: `./types.ts`.
 */
export declare const WppTopNavSticky: import("react").ForwardRefExoticComponent<WppTopNavStickyProps & import("react").RefAttributes<HTMLWppTopNavStickyElement>>;
