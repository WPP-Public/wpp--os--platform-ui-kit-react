/**
 * The public types of `wpp-input` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { MaskitoMask, MaskitoOptions } from '@maskito/core';
import type { MaskitoNumberParams } from '@maskito/kit';
export type InputValue = string;
export interface InputChangeEventDetail extends BaseFormControlEventDetail<InputValue> {
    rawValue?: string;
    name?: string;
}
export type InputTypes = 'text' | 'password' | 'search' | 'number' | 'email' | 'tel' | 'url' | 'decimal';
export type tabElements = 'input' | 'icon' | 'inlineMessage';
export type InputLabelConfig = LabelConfig;
export type InputLocaleInterface = {
    minLengthErrorMessage: (minLength: number) => string;
    maxLengthErrorMessage: (maxLength: number) => string;
    /** Accessible name of the button that clears the input. */
    clearInput: string;
    /** Accessible name of the spinner a search input shows while loading. */
    loading: string;
};
declare const _CountryCodes: import("libphonenumber-js").CountryCode[];
export type CountryCode = (typeof _CountryCodes)[number];
export type MaskOptions = {
    decimalPatternOptions?: MaskitoNumberParams;
    maskPlaceholder?: string;
    customPatternOptions?: MaskitoOptions;
    telPatternOptions?: MaskitoTelephoneParams;
};
export type MaskitoTelephoneParams = {
    mask?: MaskitoMask;
    countryCode?: CountryCode;
    countryPhoneCode?: string;
};
/** The props of `wpp-input`, all optional — published as `JSX.WppInput`. */
interface WppInputOwnProps {
    /**
     * ARIA attributes for the native input - each key becomes its `aria-*` attribute (`role` stays
     * `role`). Give `label` when there is no visible label (`labelConfig`); a combobox built on the
     * input sets `role`, `expanded`, `controls`, `haspopup` and `autocomplete` here.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the input once it has rendered, with the caret after its value.
     */
    autoFocus?: boolean;
    /**
     * The native input's `autocomplete`: `on`, `off` or an HTML autofill token (`email`, `username`
     * ...). Any other value falls back to `off`.
     */
    autocomplete?: string;
    /**
     * The value shown first when `value` is not set. Typing or clearing replaces it; changing it
     * later has no effect.
     */
    defaultValue?: InputValue;
    /**
     * Disables the input: no typing, no hover, no clear icon. The whole input, label and message included,
     * fades to `--wpp-opacity-40` over its idle look, unfilled.
     */
    disabled?: boolean;
    /**
     * The label above the input, 8 px over it (`text`, plus `icon` and `description` for its info
     * tooltip). With it, the label names the input, and shows `(Optional)` unless `required`.
     */
    labelConfig?: InputLabelConfig;
    /**
     * tippy.js options for the label's info tooltip (https://atomiks.github.io/tippyjs/v6/all-props/).
     * Defaults to a `fixed` popper strategy.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * With `type: 'search'`, replaces the search icon with a spinner and marks the input busy. No
     * effect on other types, nor while `disabled`.
     */
    loading?: boolean;
    /**
     * The length-validation messages: `minLengthErrorMessage(minLength)` and
     * `maxLengthErrorMessage(maxLength)`, each returning the text to show.
     */
    locales?: Partial<InputLocaleInterface>;
    /**
     * Formats what is typed, with maskito: `decimalPatternOptions` (numbers), `customPatternOptions`
     * (any pattern), `telPatternOptions` (with `type: 'tel'`), and `maskPlaceholder`. For the `text`,
     * `tel`, `search`, `url` and `password` types; the input becomes `text` for any other. Then
     * `onWppChange` also carries `rawValue`.
     */
    maskOptions?: MaskOptions;
    /**
     * Shows an error message, and a `--wpp-color-border-negative` border, once the value is longer than this. The input
     * still accepts the characters.
     */
    maxLength?: number;
    /**
     * Cuts the message after this many characters, the whole of it in a tooltip. `auto`: cut where
     * the message overflows its line.
     */
    maxHelperTextLength?: number | 'auto';
    /**
     * A message 4 px below the input: helper text in `--wpp-color-foreground-secondary`, or a warning or an error, as
     * `helperTextType` says.
     */
    helperText?: string;
    /**
     * `error`: a `--wpp-color-border-negative` border and the message as an error, with its icon. `warning`: a
     * `--wpp-color-border-warning` border and a warning message. Unset: the message is helper text.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Shows an error message, and a `--wpp-color-border-negative` border, while the value is shorter than this - checked
     * as the user types (not while empty) and on blur.
     */
    minLength?: number;
    /**
     * The native input's `name`, also its `id` (without one, an id unique to the input) and the base
     * of the label's (`<name>-label`). Not its accessible name.
     */
    name?: string;
    /**
     * Fires when the input loses focus; `detail` is the browser's `blur` event.
     */
    onWppBlur?: (event: WppInputCustomEvent<FocusEvent>) => void;
    /**
     * Fires on each change the user makes - typing, pasting, clearing with the cross icon - and on
     * `setValue()`. `detail`: `{ value, name }`, plus `rawValue` (the value without its mask) when a
     * mask applies.
     */
    onWppChange?: (event: WppInputCustomEvent<InputChangeEventDetail>) => void;
    /**
     * Fires when the input gets focus; `detail` is the browser's `focus` event. A `search` input
     * selects its text on focus.
     */
    onWppFocus?: (event: WppInputCustomEvent<FocusEvent>) => void;
    /**
     * The hint shown while the input is empty, in `--wpp-color-foreground-tertiary`.
     */
    placeholder?: string;
    /**
     * The value can be read, selected and copied, but not edited. It looks like an editable input.
     */
    readOnly?: boolean;
    /**
     * Makes the native input `required` (`aria-required`) and hides the label's `(Optional)`.
     */
    required?: boolean;
    /**
     * `md`: a 40 px high input with 8 px corners. `sm`: 32 px high with 6 px corners. Both in the `body-sm-base`
     * text style.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * tippy.js options for the tooltip of a message cut by `maxHelperTextLength`
     * (https://atomiks.github.io/tippyjs/v6/all-props/).
     */
    tooltipConfig?: DropdownConfig;
    /**
     * The native input's type. `decimal`: a text input taking a number with one `.` or `,` separator.
     * `number`: digits only, no spin buttons. `search`: a search icon at the start, and the text
     * selected on focus. `tel`: formatted by `maskOptions.telPatternOptions`.
     */
    type?: InputTypes;
    /**
     * The value shown. The input follows changes to it; typing changes it on the element
     * (`ref.current.value`) too.
     */
    value?: InputValue;
    /**
     * Shows a cross icon at the end while the input is hovered or focused and has a value, when it
     * is at least 200 px wide; clicking it clears the value and fires `onWppChange`.
     */
    withCrossIcon?: boolean;
}
/** The `@internal` props: on the element, never in `JSX.WppInput` — for this library's own components to pass. */
interface WppInputInternalProps {
    /**
     * The configuration for the tooltip displayed when the input is truncated.
     */
    truncationTooltipConfig?: DropdownConfig;
}
/**
 * The component's props: its own props (`JSX.WppInput`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputProps extends WppInputOwnProps, WppInputInternalProps, Omit<WppBaseProps<HTMLWppInputElement>, keyof WppInputOwnProps | keyof WppInputInternalProps> {
}
/** The own props as the element exposes them (`Components.WppInput`). */
interface WppInputElementProps {
    /**
     * Contains the input `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the input should be focused on page load
     */
    autoFocus: boolean;
    /**
     * Defines the autocomplete behavior for the input. Possible values: - "on": Enables autocomplete for the input. - "off": Disables autocomplete for the input. - Additional valid values: See HTML specifications (e.g., "name", "email", "username"). Default: "off"
     */
    autocomplete: string;
    /**
     * Defines the default value of the input. Note: This value is used only when the component is uncontrolled.
     */
    defaultValue?: InputValue;
    /**
     * If the input is disabled.
     */
    disabled: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: InputLabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * If the component is loading.
     */
    loading: boolean;
    /**
     * Defines the component locale types.
     */
    locales: Partial<InputLocaleInterface>;
    /**
     * Defines the custom mask options. Under the hood, the masking is done using maskito library. Provides various options, such as: custom patterns, telephone and number patterns. Developers can also enable the placeholder for the mask by providing the `maskPlaceholder` property. It can be used with the following types: 'text', 'tel', 'search', 'url', 'password'.
     */
    maskOptions?: MaskOptions;
    /**
     * Indicates the maximum number of characters the input can accept. If the user introduces more characters, the input will display an error.
     */
    maxLength?: number;
    /**
     * Defines the input message maximum length.
     */
    maxHelperTextLength?: number | 'auto';
    /**
     * Defines the input message.
     */
    helperText?: string;
    /**
     * Defines the input message type.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Indicates the minimum number of characters the input can accept. If the user introduces less characters, the input will display an error.
     */
    minLength?: number;
    /**
     * Defines the input name.
     */
    name?: string;
    /**
     * Defines the input placeholder.
     */
    placeholder?: string;
    /**
     * If the input is readonly.
     */
    readOnly: boolean;
    /**
     * If the input is required.
     */
    required: boolean;
    /**
     * Defines the input size.
     */
    size: 'md' | 'sm';
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * The configuration for the tooltip displayed when the input is truncated.
     */
    truncationTooltipConfig: DropdownConfig;
    /**
     * Defines the input type.
     */
    type: InputTypes;
    /**
     * Defines the input value.
     */
    value: InputValue;
    /**
     * If the input displays a cross icon on the right side. Clicking the icon will reset the value of the input. Note: The cross icon will appear only on inputs that have a min-width of 160px.
     */
    withCrossIcon: boolean;
}
/** The component's ref methods. */
interface WppInputMethods {
    /**
     * Method that returns current input value.
     */
    getValue(): Promise<InputValue>;
    /**
     * Method that selects all the text in an element
     */
    select(): Promise<void>;
    /**
     * Method that sets focus on the native input.
     */
    setFocus(isOutlined?: boolean): Promise<void>;
    /**
     * Method that sets the input value programmatically.
     */
    setValue(value: InputValue): Promise<void>;
}
/** The event an `onWpp*` prop of `WppInput` receives: its `detail`, dispatched on the element. */
export interface WppInputCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInputElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInput` (`docs/api/README.md` §1). */
        interface WppInput extends WppInputOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInput`); `HTMLWppInputElement` extends it. */
        interface WppInput extends Readonly<WppInputElementProps>, WppInputMethods {
        }
    }
}
declare global {
    /** What a `WppInput` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputElement extends WppElement<Components.WppInput> {
    }
}
export {};
