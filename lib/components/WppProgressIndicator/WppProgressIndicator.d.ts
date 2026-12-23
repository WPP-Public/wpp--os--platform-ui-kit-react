import type { WppProgressIndicatorProps } from './types.js';
/**
 * A determinate or indeterminate progress bar or ring. The root carries `role="progressbar"`.
 * - `aria-valuenow` is left out while indeterminate (not 0 for `value={0}` while animating), and is
 *   the drawn value, clamped to 0-100, so it never leaves `aria-valuemin`/`max`;
 * - every `ariaProps` key reaches the root through `getAriaProps`, not only `label`/`labelledby`;
 * - the percentage is a real text element, rounded, hidden from assistive technology (the value is
 *   already announced), not a CSS counter;
 * - it draws no text of its own to name it: the app names it with `ariaProps.label`, or
 *   `ariaProps.labelledby` pointing at its own visible text.
 */
export declare const WppProgressIndicator: import("react").ForwardRefExoticComponent<WppProgressIndicatorProps & import("react").RefAttributes<HTMLWppProgressIndicatorElement>>;
