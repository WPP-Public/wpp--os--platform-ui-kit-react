import type { WppCanvasModalProps } from './types.js';
/**
 * WppCanvasModal - a panel docked to the right edge of the viewport, beside the page rather than over
 * it (no backdrop, no focus trap): a header with the title and a close button, a body for the
 * default slot, an optional action bar, and a handle on its left edge to resize it.
 *
 * Behaviour:
 * - It never closes itself on a user's request: the close button and Escape (with focus inside the
 *   panel) emit `wppCanvasModalClose` with their `reason`, and the app sets `open`.
 * - The root's `visibility` transition drives the open and close events and `wpp-hidden`; only the
 *   root's own transition counts. Focus moves to the panel once it has opened on the page - not when
 *   it is mounted open.
 * - The resize handle is a window splitter: a drag on its left edge or the arrow keys (10 px a
 *   press), Home and End change the width between 280 and 440 px; `wppCanvasModalResize` fires once
 *   on release for a drag, on every step for the keyboard.
 * - One Escape closes one layer; closing gives focus back to what had it as the panel opened, or to
 *   where it came in from, even for a panel that did not open with it; the panel takes focus without
 *   a ring, keeps its edge in forced colors, and fades instead of sliding with reduced motion (the
 *   stylesheet).
 *
 * API: `./types.ts`.
 * Figma: CanvasModal `112193:3431` (the Modal page).
 */
export declare const WppCanvasModal: import("react").ForwardRefExoticComponent<WppCanvasModalProps & import("react").RefAttributes<HTMLWppCanvasModalElement>>;
