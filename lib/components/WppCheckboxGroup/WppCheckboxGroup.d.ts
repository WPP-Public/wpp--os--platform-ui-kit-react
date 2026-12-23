import type { WppCheckboxGroupProps } from './types.js';
/**
 * WppCheckboxGroup - a set of `WppCheckbox` options the user ticks any number of, with an optional
 * label above and a validation message below.
 *
 * Each checkbox reads `checked` and `isGroupItem` from the group's context (`context.ts`): ticked
 * when its value is in the group's, and without its own "(Optional)" (the group's label carries
 * it). A click, Enter or Space on an uncontrolled checkbox toggles its value in the group, after
 * the checkbox's own `wppChange`.
 *
 * Its label is plain text, not a `legend` (which means nothing outside a `fieldset`);
 * `wppFocus` / `wppBlur` fire when focus enters or leaves the group, not as it moves between its
 * checkboxes (approved 2026-11-27); and the label and message ids are generated
 * per group, so each group on a page names and describes itself.
 *
 * API: `./types.ts`
 */
export declare const WppCheckboxGroup: import("react").ForwardRefExoticComponent<WppCheckboxGroupProps & import("react").RefAttributes<HTMLWppCheckboxGroupElement>>;
