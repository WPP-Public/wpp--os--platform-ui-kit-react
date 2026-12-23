import type { WppRadioGroupProps } from './types.js';
/**
 * WppRadioGroup - a set of `WppRadio` options the user picks exactly one from, with an optional
 * label above and a validation message below.
 *
 * Each radio registers with the group through its context (`context.ts`) and reads its `checked`,
 * `isGroupItem` and `index` from it: checked when its value is the group's, a group item (no
 * "(Optional)" of its own), and in the tab order only when it is the group's tab stop - the checked enabled
 * radio, else the first enabled one. A click, Enter or Space on a radio selects it through the group
 * after the radio's own `wppChange`.
 *
 * The arrow keys on a radio move the selection and the focus to the next or previous enabled radio,
 * wrapping around at either end - but only from a radio, not an info icon. `wppFocus` / `wppBlur` fire
 * when focus enters or leaves the group, not as it moves between its radios. Its label is plain text,
 * not a heading. `required` marks the group required; its radios are group items (`isGroupItem`),
 * never required themselves.
 *
 * API: `./types.ts`
 */
export declare const WppRadioGroup: import("react").ForwardRefExoticComponent<WppRadioGroupProps & import("react").RefAttributes<HTMLWppRadioGroupElement>>;
