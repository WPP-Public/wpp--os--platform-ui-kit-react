/**
 * The public types of `wpp-segmented-control-item` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { SegmentedControlItemChangeEventDetail, SegmentedControlItemSize, WppSegmentedControlItemAriaProps } from '../WppSegmentedControl/types.js';
/** The props of `wpp-segmented-control-item`, all optional — published as `JSX.WppSegmentedControlItem`. */
interface WppSegmentedControlItemOwnProps {
    /**
     * ARIA attributes for the tab, under `tab`: `label`, `describedby` and `controls` (the id of the
     * panel the item shows) become `aria-label`, `aria-describedby` and `aria-controls` on the root;
     * `tabIndex` replaces the item's own tab stop (0 when selected, -1 otherwise), unless it is
     * disabled. An icon item has no visible text: always give it a `label`.
     */
    ariaProps?: WppSegmentedControlItemAriaProps;
    /**
     * A number shown in brackets after the label, `(3)`, 4 px from it and in the regular weight. Only a
     * `text` item shows it, and only above 0.
     */
    counter?: number;
    /**
     * Fades the item to 40% opacity (`--wpp-opacity-40`), keeping its idle colours; a selected one keeps
     * its selected fill, border, label and icon. It leaves the tab order, and a click no longer emits
     * `wppChangeSegmentedControlItem`.
     */
    disabled?: boolean;
    /**
     * Set by the segmented control when its items share its width instead of hugging their content.
     * Changes nothing in the item itself.
     */
    hugContentOff?: boolean;
    /**
     * Fires when the item loses focus; `detail` is the browser's `blur` event.
     */
    onWppBlur?: (event: WppSegmentedControlItemCustomEvent<FocusEvent>) => void;
    /**
     * Fires when an enabled item is clicked, with `{ value }`. Selecting is the segmented control's
     * job: the item itself does not change.
     */
    onWppChangeSegmentedControlItem?: (event: WppSegmentedControlItemCustomEvent<SegmentedControlItemChangeEventDetail>) => void;
    /**
     * Fires when the item gets focus; `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppSegmentedControlItemCustomEvent<FocusEvent>) => void;
    /**
     * `md`: a 40 px high item, its label 16 px from its sides. `sm`: 32 px high, the label 12 px from its
     * sides. An icon is 20 px in both.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: SegmentedControlItemSize;
    /**
     * The value the item stands for, unique among its siblings: `wppChangeSegmentedControlItem`
     * reports it, and the segmented control selects the item whose value it holds.
     */
    value: string | number;
    /**
     * `text`: the default slot holds the label, with the counter after it. `icon`: it holds one icon,
     * drawn in the state's colour, and no counter is shown.
     */
    variant?: 'text' | 'icon';
}
/** The `@internal` props: on the element, never in `JSX.WppSegmentedControlItem` — for this library's own components to pass. */
interface WppSegmentedControlItemInternalProps {
    /**
     * If the component is active.
     */
    active?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppSegmentedControlItem`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSegmentedControlItemProps extends WppSegmentedControlItemOwnProps, WppSegmentedControlItemInternalProps, Omit<WppBaseProps<HTMLWppSegmentedControlItemElement>, keyof WppSegmentedControlItemOwnProps | keyof WppSegmentedControlItemInternalProps> {
}
/** The own props as the element exposes them (`Components.WppSegmentedControlItem`). */
interface WppSegmentedControlItemElementProps {
    /**
     * If the component is active.
     */
    active: boolean;
    /**
     * Grouped ARIA props (explicit picks only). tab: { label?, describedby?, controls? }
     */
    ariaProps?: WppSegmentedControlItemAriaProps;
    /**
     * Defines the number of elements within a specific item. The counter is only displayed when the `variant` is set to 'text'.
     */
    counter: number;
    /**
     * If the component is disabled.
     */
    disabled: boolean;
    /**
     * If the item size is relative to the control bar size.
     */
    hugContentOff: boolean;
    /**
     * Defines the item size.
     */
    size: SegmentedControlItemSize;
    /**
     * Indicates value of item (must be unique)
     */
    value: string | number;
    /**
     * Defines the item style. - 'text': Displays text with an optional counter if provided. - 'icon': Displays an icon without a counter.
     */
    variant: 'text' | 'icon';
}
/** The event an `onWpp*` prop of `WppSegmentedControlItem` receives: its `detail`, dispatched on the element. */
export interface WppSegmentedControlItemCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppSegmentedControlItemElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSegmentedControlItem`, this library's `JSX.WppSegmentedControlItem` (`docs/api/README.md` §1). */
        interface WppSegmentedControlItem extends WppSegmentedControlItemOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSegmentedControlItem`); `HTMLWppSegmentedControlItemElement` extends it. */
        interface WppSegmentedControlItem extends Readonly<WppSegmentedControlItemElementProps> {
        }
    }
}
declare global {
    /** What a `WppSegmentedControlItem` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSegmentedControlItemElement extends WppElement<Components.WppSegmentedControlItem> {
    }
}
export {};
