import type { Descendants } from '../../utils/useDescendants.js';
import type { SegmentedControlItemSize, SegmentedControlValue } from './types.js';
/** What each item shares with its control. */
export interface SegmentedControlItemData {
    value: string | number;
    disabled: boolean;
}
/**
 * What `WppSegmentedControl` gives its items - `size`, `active` and the Tab stop; each item reads
 * them from the context, the control winning over
 * the item's own props.
 */
export interface SegmentedControlContextValue {
    /** The selected item's `value`: an item is `active` when its `value` is this one. */
    value: SegmentedControlValue;
    /** The item in the Tab order: the selected one if enabled, else the first enabled. */
    tabStop: string | number | undefined;
    size: SegmentedControlItemSize;
    /** The bar's `hugContentOff`: its items share a fixed width, so they shrink below their labels and cut them. */
    fixedWidth: boolean;
    /** Selects an item, as an item's `wppChangeSegmentedControlItem` asks. */
    select(value: string | number): void;
    descendants: Descendants<SegmentedControlItemData>;
}
/** `undefined` outside a `WppSegmentedControl`: an item alone keeps its own `active` and `size`. */
export declare const SegmentedControlContext: import("react").Context<SegmentedControlContextValue | undefined>;
