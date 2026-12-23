/**
 * The public types of `wpp-input-time-picker` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export interface InputTimePickerChangeEventDetails {
    timeFormat: string;
    hours: string;
    minutes: string;
    name?: string;
}
export interface InputTimePickerLocaleTypes {
    /** Accessible name for the editable time input and popup dialog. */
    timePickerLabel: string;
    /** Accessible name for the hours listbox. */
    hoursLabel: string;
    /** Accessible name for the minutes listbox. */
    minutesLabel: string;
    /** Accessible name for the clear control. */
    eraseTimeLabel: string;
    invalidValueMessage?: (value: string) => string;
}
/** The props of `wpp-input-time-picker`, all optional — published as `JSX.WppInputTimePicker`. */
interface WppInputTimePickerOwnProps {
    /**
     * The field takes no focus or typing and its dropdown stays shut: the whole component - label, field and message - fades to 40% in its enabled colours, with no clear control.
     */
    disabled?: boolean;
    /**
     * tippy.js options for the dropdown (`https://atomiks.github.io/tippyjs/v6/all-props/`), over the defaults: below the field, 4 px from it, as wide as the component (at least 150 px). Its `onShow`, `onHide` and `onClickOutside` are called after the component's own.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The label above the field (`text`, and an info icon's `icon` and `description`), in `body-sm-strong`, 8 px above it. Its `text` also names the field for screen readers. No `text`, no label.
     */
    labelConfig?: LabelConfig;
    /**
     * tippy.js options for the tooltip of the label's info icon (`https://atomiks.github.io/tippyjs/v6/all-props/`).
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The texts, to translate: `timePickerLabel` (the field without a label, and the dropdown, default "Choose time"), `hoursLabel` and `minutesLabel` (the two lists, "Hours", "Minutes"), `eraseTimeLabel` (the clear control, "Erase time") and `invalidValueMessage` (the error for a paste that is no time, given the pasted text: default "The value provided: …, is not a valid time value!").
     */
    locales?: Partial<InputTimePickerLocaleTypes>;
    /**
     * The message's length past which it is cut, its whole text in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * A message 4 px below the field: helper text in `--wpp-color-foreground-secondary`, or a warning or error with `helperTextType`. Typing replaces it; an invalid paste sets an error of its own.
     */
    helperText?: string;
    /**
     * `error`: a `--wpp-color-border-negative` border and the message as an error. `warning`: a `--wpp-color-border-warning` border and the message as a warning. With `helperText`.
     */
    helperTextType?: InputMessageTypes;
    /**
     * The step between the minutes the dropdown lists (`15`: 00, 15, 30, 45). A typed or given time is rounded to it.
     */
    minutesInterval?: 1 | 5 | 10 | 15;
    /**
     * The input's `name`, also sent in each event's `detail`. Not its accessible name.
     */
    name?: string;
    /**
     * Focus leaves the component - not when it moves to the clear control or into the dropdown.
     */
    onWppBlur?: (event: WppInputTimePickerCustomEvent<void>) => void;
    /**
     * The dropdown closes, whatever closed it: `detail` is the time then (`timeFormat` `hh:mm`, `hours`, `minutes`, empty while unset) and the `name`.
     */
    onWppChange?: (event: WppInputTimePickerCustomEvent<InputTimePickerChangeEventDetails>) => void;
    /**
     * The clear control empties the field (a click, Enter or Space): `detail` has an empty time and the `name`.
     */
    onWppClear?: (event: WppInputTimePickerCustomEvent<InputTimePickerChangeEventDetails>) => void;
    /**
     * Focus enters the component, on its input: `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppInputTimePickerCustomEvent<FocusEvent>) => void;
    /**
     * The hint an empty field shows, in `--wpp-color-foreground-tertiary`. While focused, an empty field shows the `hh:mm` mask instead.
     */
    placeholder?: string;
    /**
     * Without it the label says "(Optional)".
     */
    required?: boolean;
    /**
     * `md`: a 40 px field with 8 px corners. `sm`: 32 px with 6 px corners.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md';
    /**
     * tippy.js options for the tooltip of a message cut by `maxHelperTextLength` (`https://atomiks.github.io/tippyjs/v6/all-props/`).
     */
    tooltipConfig?: DropdownConfig;
    /**
     * The time, `hh:mm` (24 h), rounded to `minutesInterval`. Picking or typing a time changes it; read it from `onWppChange`.
     */
    value?: string;
    /**
     * The component's width, in px or % (default `198px`); never under 124 px.
     */
    width?: string;
}
/**
 * The component's props: its own props (`JSX.WppInputTimePicker`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputTimePickerProps extends WppInputTimePickerOwnProps, Omit<WppBaseProps<HTMLWppInputTimePickerElement>, keyof WppInputTimePickerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputTimePicker`). */
interface WppInputTimePickerElementProps {
    /**
     * If `true`, the time picker is disabled.
     */
    disabled: boolean;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Indicates label config.
     */
    labelConfig?: LabelConfig;
    /**
     * Dropdown config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Defines accessible labels used by the time picker, using English defaults.
     */
    locales: Partial<InputTimePickerLocaleTypes>;
    /**
     * Indicates time picker message maximum length
     */
    maxHelperTextLength?: number;
    /**
     * Indicates time picker message.
     */
    helperText?: string;
    /**
     * Indicates time picker message type. This property should be used together with "messagae" property for "error" and "warning" states.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the interval of minutes. Can take of one of the following values: 1, 5, 10, 15
     */
    minutesInterval: 1 | 5 | 10 | 15;
    /**
     * Indicates time picker name.
     */
    name?: string;
    /**
     * Defines the placeholder of the time picker. Placeholder is displayed when there is no value in the time picker.
     */
    placeholder: string;
    /**
     * If `true`, the datepicker input is required
     */
    required: boolean;
    /**
     * Defines the time picker size, which differs in terms of paddings.
     */
    size: 'sm' | 'md';
    /**
     * Defines the tooltip configuration for the message below the input. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Value of time picker. Should always have a valid time format.
     */
    value: string;
    /**
     * The width of time picker. Values can be in "px" or in "%". Default value is "198px".
     */
    width: string;
}
/** The event an `onWpp*` prop of `WppInputTimePicker` receives: its `detail`, dispatched on the element. */
export interface WppInputTimePickerCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInputTimePickerElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputTimePicker` (`docs/api/README.md` §1). */
        interface WppInputTimePicker extends WppInputTimePickerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputTimePicker`); `HTMLWppInputTimePickerElement` extends it. */
        interface WppInputTimePicker extends Readonly<WppInputTimePickerElementProps> {
        }
    }
}
declare global {
    /** What a `WppInputTimePicker` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputTimePickerElement extends WppElement<Components.WppInputTimePicker> {
    }
}
export {};
