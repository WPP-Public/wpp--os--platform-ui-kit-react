/**
 * The public types of `wpp-segmented-control` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type SegmentedControlItemSize = 'md' | 'sm';
export type SegmentedControlValue = string | number;
export type SegmentedControlReason = string;
export type SegmentedControlChangeEventDetail = BaseFormControlEventDetail<SegmentedControlValue> | {
    value: SegmentedControlValue;
    reason: SegmentedControlReason;
};
export interface SegmentedControlItemChangeEventDetail {
    value: string | number;
}
export type SegmentedControlLabelConfig = LabelConfig;
export type WppSegmentedControlAriaProps = {
    tablist?: Pick<AriaProps, 'label' | 'labelledby'>;
};
export type WppSegmentedControlItemAriaProps = {
    tab?: Pick<AriaProps, 'label' | 'describedby' | 'controls' | 'tabIndex'>;
};
export interface SegmentedControlLocaleInterface {
    tablistLabel?: string;
}
/** The props of `wpp-segmented-control`, all optional — published as `JSX.WppSegmentedControl`. */
interface WppSegmentedControlOwnProps {
    /**
     * ARIA attributes for the tab list, under `tablist`: `label` becomes its `aria-label`, `labelledby`
     * its `aria-labelledby`. Without them the list is named by the label (`labelConfig.text`) when there
     * is one, else by `locales.tablistLabel`.
     */
    ariaProps?: WppSegmentedControlAriaProps;
    /**
     * Stops the items hugging their content: the bar takes `width` and its items share it equally.
     * Off, each item is as wide as its label or icon and its padding.
     */
    hugContentOff?: boolean;
    /**
     * The label above the bar, 8 px over it: its `text`, and an info `icon` with a `description`
     * tooltip. With `text` it also names the tab list. No `text`, no label.
     */
    labelConfig?: SegmentedControlLabelConfig;
    /**
     * Options for the tooltip of the label's info icon (tippy.js props). By default it is positioned
     * `fixed`.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Accessible text: `tablistLabel` names the tab list when neither `ariaProps.tablist` nor a label
     * does. Default `Segmented Control`.
     */
    locales?: Partial<SegmentedControlLocaleInterface>;
    /**
     * Fires when the focus leaves the control - not while it moves between its items. `detail` is the
     * browser's `blur` event.
     */
    onWppBlur?: (event: WppSegmentedControlCustomEvent<FocusEvent>) => void;
    /**
     * Fires whenever `value` changes - a click on an item, Enter or Space released on one, or a new
     * `value` from the app - with `{ value, reason: 'valueChanged' }`. Not on the first render, nor
     * for a click on the selected or a disabled item.
     */
    onWppChange?: (event: WppSegmentedControlCustomEvent<SegmentedControlChangeEventDetail>) => void;
    /**
     * Fires when the focus comes into the control - not while it moves between its items. `detail` is the
     * browser's `focus` event.
     */
    onWppFocus?: (event: WppSegmentedControlCustomEvent<FocusEvent>) => void;
    /**
     * Marks the field as required: the label drops its "(Optional)". Changes nothing without a label.
     */
    required?: boolean;
    /**
     * Set on every item. `md`: 40 px high items, the bar's outer corners 8 px. `sm`: 32 px high, 6 px
     * corners.
     * Figma's size names; `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: SegmentedControlItemSize;
    /**
     * The `value` of the selected item. The control changes it itself when the user selects another
     * item, and follows a new one from the app.
     */
    value: SegmentedControlValue;
    /**
     * Changes nothing in the control itself: set `variant` (`text` or
     * `icon`) on each item.
     */
    variant?: 'text' | 'icon';
    /**
     * The bar's width while `hugContentOff` is set, as a CSS length (`492px`); its items share it
     * equally. Ignored otherwise. Default `auto`.
     */
    width?: string;
}
/**
 * The component's props: its own props (`JSX.WppSegmentedControl`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSegmentedControlProps extends WppSegmentedControlOwnProps, Omit<WppBaseProps<HTMLWppSegmentedControlElement>, keyof WppSegmentedControlOwnProps> {
}
/** The own props as the element exposes them (`Components.WppSegmentedControl`). */
interface WppSegmentedControlElementProps {
    /**
     * Grouped ARIA props for the tablist: { label?, labelledby? } Precedence: ariaProps > locales > defaults
     */
    ariaProps?: WppSegmentedControlAriaProps;
    /**
     * If the item size is relative to the control bar size.
     */
    hugContentOff: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: SegmentedControlLabelConfig;
    /**
     * Defines the dropdown configuration for the label tooltip.
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Locales for accessible strings. Only tablistLabel currently.
     */
    locales?: Partial<SegmentedControlLocaleInterface>;
    /**
     * If `true`, the segmented control is required
     */
    required: boolean;
    /**
     * Defines the segmented control size.
     */
    size: SegmentedControlItemSize;
    /**
     * Indicates selected value
     */
    value: SegmentedControlValue;
    /**
     * Defines the component style.
     */
    variant: 'text' | 'icon';
    /**
     * Defines the control bar width, with the leftover space distributed evenly between the items. Must be in pixels, e.g. **800px**. Requires hugContentOff to be set to true for the width to take effect.
     */
    width: string;
}
/** The event an `onWpp*` prop of `WppSegmentedControl` receives: its `detail`, dispatched on the element. */
export interface WppSegmentedControlCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppSegmentedControlElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSegmentedControl`, this library's `JSX.WppSegmentedControl` (`docs/api/README.md` §1). */
        interface WppSegmentedControl extends WppSegmentedControlOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSegmentedControl`); `HTMLWppSegmentedControlElement` extends it. */
        interface WppSegmentedControl extends Readonly<WppSegmentedControlElementProps> {
        }
    }
}
declare global {
    /** What a `WppSegmentedControl` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSegmentedControlElement extends WppElement<Components.WppSegmentedControl> {
    }
}
export {};
