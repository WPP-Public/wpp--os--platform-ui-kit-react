import type { WppInputProps } from './types.js';
/**
 * WppInput - a single-line text field, with an optional label, a search icon, a clear (cross) icon
 * and a message below.
 *
 * The value it shows (`renderedValue`) is its own state, started from `value` (else
 * `defaultValue`) and following `value`; typing changes it and the element's `value`. A mask, where
 * `type` and `maskOptions` call for one, formats the field as the user types. The clear icon shows
 * while the field is hovered or focused, has a value and is at least 200 px wide.
 *
 * Accessibility: the clear icon - a button, cleared with Enter or Space - stays while it has the
 * focus, so Tab can reach it; its name and the search spinner's come from `locales`; every
 * `ariaProps` key reaches the input; and the messages describe it (`aria-describedby`).
 *
 * API: `./types.ts`
 */
export declare const WppInput: import("react").ForwardRefExoticComponent<WppInputProps & import("react").RefAttributes<HTMLWppInputElement>>;
