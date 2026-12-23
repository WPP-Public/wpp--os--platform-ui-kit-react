import type { Descendants } from '../../utils/useDescendants.js';
import type { RadioValue } from '../WppRadio/types.js';
import type { RadioGroupValue } from './types.js';
/** What each radio shares with its group: what the group reads of its radios. */
export interface RadioGroupItemData {
    value: RadioValue | undefined;
    disabled: boolean;
}
/**
 * What a `WppRadioGroup` gives the radios inside it: their `checked`, `isGroupItem` and `index`,
 * and the `select` a radio calls when it is clicked.
 */
export interface WppRadioGroupContextValue {
    /** The radios, registered by each `WppRadio` (`useDescendant`). */
    descendants: Descendants<RadioGroupItemData>;
    /** The group's current value: the radio with this value is checked, the others are not. */
    value: RadioGroupValue | undefined;
    /** The one radio in the tab order (its `index` 0): the checked enabled one, else the first enabled. */
    tabStop: HTMLElement | null;
    /** Called by a radio when a click, Enter or Space selects it. */
    select(value: RadioValue | undefined): void;
}
/** `undefined` outside a group: a radio alone keeps its own `checked`, `isGroupItem` and `index`. */
export declare const RadioGroupContext: import("react").Context<WppRadioGroupContextValue | undefined>;
