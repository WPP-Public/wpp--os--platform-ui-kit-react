import type { WppModalProps } from './types.js';
/**
 * WppModal - a dialog centred over a dimmed backdrop, with a header, a body that scrolls when it is
 * long, and an action bar drawn from `actionsConfig`.
 *
 * Behaviour:
 * - It never closes itself on a user's request: Escape and a backdrop click emit `wppModalClose`
 *   with their `reason`, and the app sets `open`.
 * - The root's `opacity` transition drives the open and close events; only the root's own
 *   transition counts (the backdrop's fade is not the modal's).
 * - Focus moves into the dialog as soon as it is shown (two sentinels wrap Tab around its controls) and
 *   returns to what had it on close - through that component's `setFocus()` after Escape, so a
 *   keyboard user sees the ring where they land.
 * - Opening locks the page's scroll and closing releases it, unmounting too (`applyBodyStylesIfNeeded`).
 * - One mounted open opens fully - scroll lock, focus given back when it is removed - and one
 *   Escape closes one layer (`useDialogLayer`, `hideOnEsc`).
 *
 * API: `./types.ts`.
 * Figma: Modal set `121681:28054` (size sm, md), built from its parts .Modal-ActionBar `121681:28036` and
 * .Modal-Body `121681:28298`.
 */
export declare const WppModal: import("react").ForwardRefExoticComponent<WppModalProps & import("react").RefAttributes<HTMLWppModalElement>>;
