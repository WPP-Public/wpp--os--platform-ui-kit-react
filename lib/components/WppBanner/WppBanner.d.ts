import type { WppBannerProps } from './types.js';
/**
 * WppBanner - a full-width band at the top of a page for a system message (maintenance, an
 * expiring trial), with optional actions and a close button.
 *
 * The band slides down while `show` is true and collapses while it is false; the
 * message stays on one line, cut with an ellipsis, and shows itself whole in a tooltip once it no
 * longer fits; the close button hides the banner and emits `wppClose`.
 *
 * Hidden, the banner is `visibility: hidden` once it has collapsed, so screen readers no longer read
 * its message and its buttons leave the tab order; and it does not slide under
 * `prefers-reduced-motion`. It collapses to its content's real height (a grid row going from `0fr` to
 * `1fr`), so a message that changes height after load still fits.
 *
 * API: `./types.ts`.
 */
export declare const WppBanner: import("react").ForwardRefExoticComponent<WppBannerProps & import("react").RefAttributes<HTMLWppBannerElement>>;
