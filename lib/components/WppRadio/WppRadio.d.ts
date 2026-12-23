import type { WppRadioProps } from './types.js';
/**
 * WppRadio - one option of a set the user picks exactly one from, with an optional label.
 *
 * The native `<input type="radio">` lies over the drawn circle, transparent, so a click on the
 * circle is a click on the input and a click on the label text reaches it through the `<label for>`.
 * Each click selects the radio and emits `wppChange` - even when it
 * is already selected. A radio never deselects itself: the app, or its `WppRadioGroup`, clears the
 * others.
 *
 * Inside a `WppRadioGroup` the radio registers with it (its context) and takes from it what the
 * group sets on its radios: `checked` (its value is the group's, when the group has one),
 * `isGroupItem` (no "(Optional)" on its label and no `required` on its input: the group is what is
 * required) and `index` (0 for the group's one tab stop, -1 for the others). A click
 * then selects it through the group, after the radio's own `wppChange`.
 *
 * The input has no `name` attribute: radios sharing a name with no form are one native group, so
 * the browser would uncheck the others and move the selection on arrow keys behind React's back.
 * `name` travels in the event's `detail`.
 *
 * Enter and Space select it through the same path as a click (one `wppChange`); a held key's
 * repeats are ignored, so a held key does not emit again and again.
 *
 * API: `./types.ts`
 */
export declare const WppRadio: import("react").ForwardRefExoticComponent<WppRadioProps & import("react").RefAttributes<HTMLWppRadioElement>>;
