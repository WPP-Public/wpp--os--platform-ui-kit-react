import type { WppFullScreenModalProps } from './types.js';
/**
 * WppFullScreenModal - a dialog that fills most of the screen over a dimmed backdrop: a header with
 * the title and a close button, a body that scrolls, and an action bar drawn from `actionsConfig`.
 *
 * Behaviour:
 * - It never closes itself on a user's request: Escape, the close button and a backdrop click emit
 *   `wppFullScreenModalClose` with their `reason` (the close button's is `escapePress`), and
 *   the app sets `open`.
 * - The root's `opacity` transition drives the open and close events; only the root's own transition
 *   counts (the backdrop's fade is not the modal's).
 * - Focus moves into the dialog as soon as it is shown (two sentinels wrap Tab around its controls) and
 *   returns to what had it on close - through that component's `setFocus()` after Escape or the
 *   close button, so a keyboard user sees the ring where they land.
 * - Opening locks the page's scroll and closing releases it (`applyBodyStylesIfNeeded`).
 * - One mounted open opens fully - scroll lock, focus given back when it is removed - and one Escape
 *   closes one layer (`useDialogLayer`, `hideOnEsc`).
 *
 * API: `./types.ts`.
 * Figma: Full-screen Modal set `57756:55491`, one variant per screen size
 * (`docs/figma-variants/wpp-full-screen-modal.json`).
 */
export declare const WppFullScreenModal: import("react").ForwardRefExoticComponent<WppFullScreenModalProps & import("react").RefAttributes<HTMLWppFullScreenModalElement>>;
