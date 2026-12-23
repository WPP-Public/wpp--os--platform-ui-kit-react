import type { WppSegmentedControlProps } from './types.js';
/**
 * WppSegmentedControl - a bar of `WppSegmentedControlItem`s, one of them selected: the one whose
 * `value` is the control's `value`. An optional label sits above it.
 *
 * The control owns the selection: a click on an item (its
 * `wppChangeSegmentedControlItem`), or Enter or Space released on the focused item, selects it, and
 * every change of `value` - an app's new `value` too - emits `wppChange`. The arrow keys, Home and End
 * move the focus between the enabled items (the WAI-ARIA tabs pattern with manual activation). The
 * items read their `size`, whether they are selected and whether they hold the Tab stop from the
 * control (`context.ts`).
 *
 * API: `./types.ts`
 */
export declare const WppSegmentedControl: import("react").ForwardRefExoticComponent<WppSegmentedControlProps & import("react").RefAttributes<HTMLWppSegmentedControlElement>>;
