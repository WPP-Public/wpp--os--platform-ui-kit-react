import type { CheckboxValue } from '../WppCheckbox/types.js';
import type { CheckboxGroupValue } from './types.js';
/**
 * What a `WppCheckboxGroup` gives the checkboxes inside it: whether each is ticked, and the toggle
 * an uncontrolled one calls; each also drops its own "(Optional)". It never reads its checkboxes (no tab stop or keys to manage), so they do
 * not register with it.
 */
export interface WppCheckboxGroupContextValue {
    /** The group's current value: a checkbox whose value is in it is ticked, the others are not. */
    value: CheckboxGroupValue[];
    /** Called by an uncontrolled checkbox when a click, Enter or Space toggles it. */
    toggle(value: CheckboxValue | undefined): void;
}
/** `undefined` outside a group: a checkbox alone keeps its own `checked` and `isGroupItem`. */
export declare const CheckboxGroupContext: import("react").Context<WppCheckboxGroupContextValue | undefined>;
