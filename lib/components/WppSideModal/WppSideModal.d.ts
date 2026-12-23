import type { WppSideModalProps } from './types.js';
/**
 * WppSideModal - a dialog panel that slides in from the right edge, over a dimmed backdrop, with a
 * header (title, optional back button, header actions, close button), a scrolling body and an
 * action bar.
 *
 * Behaviour:
 * - It never closes itself on a user's request: the close button, Escape and a backdrop click emit
 *   `wppSideModalClose` with their `reason`, and the app sets `open`. The one exception is a click outside the panel with `osBarCompatible`, which also closes it.
 * - The root's `visibility` transition drives the open/close events and `wpp-hidden`; only the
 *   root's own `visibility` transition counts, never a slotted child's, which bubbles to it.
 * - Focus moves into the panel on open (with the backdrop, two sentinels wrap Tab around its controls) and
 *   returns to what had it on close - through that component's `setFocus()` after Escape, so a
 *   keyboard user sees the ring where they land.
 * - With the backdrop, the page's scroll is locked while open and released on close or unmount
 *   (`applyBodyStylesIfNeeded`), by `open` or `openModal()` alike (approved 2026-11-27).
 * - One mounted open opens fully - scroll lock, focus given back when it is removed - and one
 *   Escape closes one layer (`useDialogLayer`, `hideOnEsc`).
 *
 * API: `./types.ts`.
 * Figma: Side Modal set `13569:4335`, one variant per `size`.
 */
export declare const WppSideModal: import("react").ForwardRefExoticComponent<WppSideModalProps & import("react").RefAttributes<HTMLWppSideModalElement>>;
