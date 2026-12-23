import type { WppInputCounterProps } from './types.js';
/**
 * WppInputCounter - a number input between a minus and a plus button (a "nudger"), with an optional
 * label above it and a validation message below it.
 *
 * `value` is the component's own state: the buttons, typing and the arrow keys change
 * it, and a new `value` prop replaces it. The input shows it as text, through `format`; while the
 * input is empty (or holds a decimal still being typed) the shown text and the number differ, and the
 * buttons count from `min`. Leaving the counter with the input empty puts `min` back.
 *
 * The arrow keys emit `wppChange` as the buttons do; the label names the input whatever `name` is (its id is its own, not `name`), and every `ariaProps`
 * key reaches the input.
 */
export declare const WppInputCounter: import("react").ForwardRefExoticComponent<WppInputCounterProps & import("react").RefAttributes<HTMLWppInputCounterElement>>;
