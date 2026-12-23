/**
 * The public types of `wpp-radio-group` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type RadioGroupValue = string | number;
export type RadioGroupChangeEvent = BaseFormControlEventDetail<RadioGroupValue>;
/** The props of `wpp-radio-group`, all optional — published as `JSX.WppRadioGroup`. */
interface WppRadioGroupOwnProps {
    /**
     * `labelledby`: the id given to the group's label and named by the group's `aria-labelledby`.
     * `describedby`: the id given to the message and, while a message shows, named by
     * `aria-describedby`. Each id left out is generated, unique on the page; set one to point the group
     * at your own label, or to choose the ids. Every other key goes on the group as `aria-<key>`:
     * `label` names a group with no label to show.
     */
    ariaProps?: AriaProps;
    /**
     * `column` (the default): the radios one under the other, 12 px apart. `row`: side by side, 20 px
     * apart.
     */
    direction?: 'column' | 'row';
    /**
     * The space between the radios in px, replacing the direction's 12 px (column) or 20 px (row).
     */
    gap?: number;
    /**
     * The label above the radios: its `text` (`body-sm-strong`, followed by "(Optional)" unless
     * `required`), and an optional info `icon` whose tooltip shows `description`. Without `text`, no
     * label renders.
     */
    labelConfig?: LabelConfig;
    /**
     * tippy.js options for the tooltip of the label's info icon (`labelConfig.icon`), e.g. its
     * `placement` (https://atomiks.github.io/tippyjs/v6/all-props/).
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Cuts the message after this many characters, followed by ' ...'; the whole message then shows in a
     * tooltip. Without it, a message too long for its line is cut where the line ends.
     */
    maxHelperTextLength?: number;
    /**
     * A validation message 12 px below the radios: 12 px text beside a 20 px icon, coloured by
     * `helperTextType`. Empty (the default): no message.
     */
    helperText?: string;
    /**
     * The message's kind: `error` (red, an error icon, and the group invalid for screen readers) or
     * `warning` (orange, a warning icon).
     */
    helperTextType?: InputMessageTypes;
    /**
     * Fires when focus leaves the group, not as it moves between its radios; `detail` is the browser's
     * `blur` event.
     */
    onWppBlur?: (event: WppRadioGroupCustomEvent<FocusEvent>) => void;
    /**
     * Fires when a click, Enter, Space or an arrow key selects a radio other than the selected one, with
     * `detail` `{ value }`, the new value. Not fired when `value` changes through the prop.
     */
    onWppChange?: (event: WppRadioGroupCustomEvent<RadioGroupChangeEvent>) => void;
    /**
     * Fires when focus moves into the group from outside it, not as it moves between its radios;
     * `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppRadioGroupCustomEvent<FocusEvent>) => void;
    /**
     * Marks the group required for screen readers and drops its label's "(Optional)", shown by
     * default. Its radios' labels never show "(Optional)", whatever it is.
     */
    required?: boolean;
    /**
     * The selected radio's `value`: the radio whose `value` equals it is selected and the others are
     * not. Selecting another radio changes it.
     */
    value?: RadioGroupValue;
}
/**
 * The component's props: its own props (`JSX.WppRadioGroup`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppRadioGroupProps extends WppRadioGroupOwnProps, Omit<WppBaseProps<HTMLWppRadioGroupElement>, keyof WppRadioGroupOwnProps> {
}
/** The own props as the element exposes them (`Components.WppRadioGroup`). */
interface WppRadioGroupElementProps {
    /**
     * Contains the checkbox group `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Defines the direction in which the checkbox items are displayed. By default, the items are displayed vertically (in a column).
     */
    direction: 'column' | 'row';
    /**
     * Gap between radio buttons in pixels
     */
    gap?: number;
    /**
     * Indicates the label configuration for the radio group.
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
     * Defines the message that is going to be displayed below the radio group. This property should be used in case there is an error / warning that needs to be displayed on the component.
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
     * Defines the radio group value.
     */
    value: RadioGroupValue;
}
/** The event an `onWpp*` prop of `WppRadioGroup` receives: its `detail`, dispatched on the element. */
export interface WppRadioGroupCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppRadioGroupElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppRadioGroup`, this library's `JSX.WppRadioGroup` (`docs/api/README.md` §1). */
        interface WppRadioGroup extends WppRadioGroupOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppRadioGroup`); `HTMLWppRadioGroupElement` extends it. */
        interface WppRadioGroup extends Readonly<WppRadioGroupElementProps> {
        }
    }
}
declare global {
    /** What a `WppRadioGroup` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppRadioGroupElement extends WppElement<Components.WppRadioGroup> {
    }
}
export {};
