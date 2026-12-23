import type { WppSpinnerProps } from './types.js';
/**
 * WppSpinner — a loading spinner that indicates work in progress.
 *
 * Sizes (Figma): the arc is drawn at its real pixel size — 16 / 36 / 64px with a 2 / 4 / 6px
 * stroke — and padded to a 20 / 48 / 80px box (see `consts.ts` and the SCSS module; the SCSS draws
 * sm and md larger than `SPINNER_GEOMETRY`'s rings).
 *
 * Accessibility: the spinner is decorative (`aria-hidden`) unless `ariaProps.label` is a
 * non-empty string; then it is a polite live region (`role="status"`) whose visually hidden
 * TEXT is the label. The text is inserted shortly after the region appears and updated when
 * the label changes, because screen readers announce changes to a live region's content —
 * not its `aria-label`, and often not content already present when the region appears.
 * Only `label` is read from `ariaProps`.
 */
export declare const WppSpinner: import("react").ForwardRefExoticComponent<WppSpinnerProps & import("react").RefAttributes<HTMLWppSpinnerElement>>;
