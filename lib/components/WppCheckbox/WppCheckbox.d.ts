import type { WppCheckboxProps } from './types.js';
/**
 * WppCheckbox - a box the user ticks to select an option, with an optional label, a third
 * "mixed" state (`indeterminate`) and a validation message below it.
 *
 * The native `<input type="checkbox">` lies over the drawn box, transparent, so a click on the box
 * is a click on the input and a click on the label text reaches it through the `<label for>`: the
 * browser toggles it, and `onChange` turns that into the state change and `wppChange`. In
 * controlled mode the state does not change, so React puts the input back to the prop.
 *
 * Enter and Space toggle it too, through the same path as a click (one
 * `wppChange`, the controlled rule kept, `indeterminate` cleared).
 *
 * API: `./types.ts`
 */
export declare const WppCheckbox: import("react").ForwardRefExoticComponent<WppCheckboxProps & import("react").RefAttributes<HTMLWppCheckboxElement>>;
