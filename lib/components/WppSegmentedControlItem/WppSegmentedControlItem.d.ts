import type { WppSegmentedControlItemProps } from './types.js';
/**
 * WppSegmentedControlItem - one option of a segmented control: a label, with an optional counter
 * after it, or a single icon.
 *
 * The root itself is the tab: `role="tab"`, focusable, with a roving `tabindex` (only
 * the selected, enabled item is in the tab order), `aria-selected` and `aria-disabled`. Selecting is
 * the segmented control's job: a click only emits `wppChangeSegmentedControlItem`, and the arrow keys
 * belong to the control, so Enter and Space here only show the pressed look while held.
 *
 * Inside a `WppSegmentedControl`, the control decides the item's size, whether it is selected and
 * whether it holds the Tab stop (`../WppSegmentedControl/context.ts`); a click selects it there, right
 * after the item's own event. The control reads each item's `disabled` through its registration
 * (`useDescendant`) and renders again when it changes (component-conventions section 3).
 *
 * API: `./types.ts`
 */
export declare const WppSegmentedControlItem: import("react").ForwardRefExoticComponent<WppSegmentedControlItemProps & import("react").RefAttributes<HTMLWppSegmentedControlItemElement>>;
