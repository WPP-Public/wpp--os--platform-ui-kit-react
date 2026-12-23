/**
 * The public types of `wpp-checkbox-group` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type CheckboxGroupValue = string | number;
export type CheckboxGroupChangeEvent = BaseFormControlEventDetail<CheckboxGroupValue[]> & {
    name?: string;
};
/** The props of `wpp-checkbox-group`, all optional — published as `JSX.WppCheckboxGroup`. */
interface WppCheckboxGroupOwnProps {
    /**
     * ARIA for the group. `labelledby` and `describedby` are the ids its label and its message get
     * (each generated when not given); `label` names the group when it shows no label; any other key
     * goes on the group as its `aria-*` attribute.
     */
    ariaProps?: AriaProps;
    /**
     * `column`: the checkboxes one under the other, 12 px apart. `row`: side by side, 20 px apart.
     */
    direction?: 'column' | 'row';
    /**
     * Replaces the space between the checkboxes, in px, in either direction.
     */
    gap?: number;
    /**
     * The label above the checkboxes, which also names the group; nothing shows without its `text`.
     * It ends in "(Optional)" unless `required` is set.
     */
    labelConfig?: LabelConfig;
    /**
     * tippy.js options for the label's info tooltip (`https://atomiks.github.io/tippyjs/v6/all-props/`).
     * By default it is positioned `fixed`.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Cuts the message after this many characters; the whole text shows in a tooltip on hover.
     */
    maxHelperTextLength?: number;
    /**
     * A validation message 12 px below the checkboxes. While it shows, it describes the group to screen readers.
     */
    helperText?: string;
    /**
     * `error` or `warning`: the message's colour and icon.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Fires when focus leaves the group, with the browser's `blur` event; not as focus moves between
     * its checkboxes.
     */
    onWppBlur?: (event: WppCheckboxGroupCustomEvent<FocusEvent>) => void;
    /**
     * Fires when a click, Enter or Space ticks or unticks a checkbox of the group, with the group's new
     * `value`, after the checkbox's own event; not when `value` changes through the prop.
     */
    onWppChange?: (event: WppCheckboxGroupCustomEvent<CheckboxGroupChangeEvent>) => void;
    /**
     * Fires when focus moves into the group from outside it, with the browser's `focus` event.
     */
    onWppFocus?: (event: WppCheckboxGroupCustomEvent<FocusEvent>) => void;
    /**
     * Drops "(Optional)" from the group's label. Its checkboxes' labels never show it inside a group.
     */
    required?: boolean;
    /**
     * The `value`s of the ticked checkboxes: a checkbox of the group is ticked when its `value` is in
     * it, whatever its own `checked`. Ticking one adds its value, unticking removes it.
     */
    value?: CheckboxGroupValue[];
}
/**
 * The component's props: its own props (`JSX.WppCheckboxGroup`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppCheckboxGroupProps extends WppCheckboxGroupOwnProps, Omit<WppBaseProps<HTMLWppCheckboxGroupElement>, keyof WppCheckboxGroupOwnProps> {
}
/** The own props as the element exposes them (`Components.WppCheckboxGroup`). */
interface WppCheckboxGroupElementProps {
    /**
     * Contains the checkbox group `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Defines the direction in which the checkbox items are displayed. By default, the items are displayed vertically (in a column).
     */
    direction: 'column' | 'row';
    /**
     * Gap between checkbox buttons in pixels
     */
    gap?: number;
    /**
     * Indicates the label configuration for the checkbox group.
     */
    labelConfig?: LabelConfig;
    /**
     * Tooltip config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Defines the message's maximum length. If the length of the message is greater than the value of this property, the message will be truncated and a tooltip will display the whole text upon hover.
     */
    maxHelperTextLength?: number;
    /**
     * Defines the message that is going to be displayed below the checkbox group. This property should be used in case there is an error / warning that needs to be displayed on the component.
     */
    helperText?: string;
    /**
     * Defines the message's type and can take one of the following values: "error" / "warning". The icon displayed for the message will change based on this property.
     */
    helperTextType?: InputMessageTypes;
    /**
     * If `true`, the group is required
     */
    required: boolean;
    /**
     * Defines the checkbox group value.
     */
    value: CheckboxGroupValue[];
}
/** The event an `onWpp*` prop of `WppCheckboxGroup` receives: its `detail`, dispatched on the element. */
export interface WppCheckboxGroupCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppCheckboxGroupElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppCheckboxGroup` (`JSX.WppCheckboxGroup`, `docs/api/README.md` §1). */
        interface WppCheckboxGroup extends WppCheckboxGroupOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppCheckboxGroup`); `HTMLWppCheckboxGroupElement` extends it. */
        interface WppCheckboxGroup extends Readonly<WppCheckboxGroupElementProps> {
        }
    }
}
declare global {
    /** What a `WppCheckboxGroup` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppCheckboxGroupElement extends WppElement<Components.WppCheckboxGroup> {
    }
}
export {};
