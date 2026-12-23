/**
 * The public types of `wpp-input-counter` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export interface InputCounterChangeEventDetail {
    value: number;
    name?: string;
}
export interface InputCounterFormat {
    searchValue: RegExp;
    replaceValue: string;
}
export type InputCounterLabelConfig = LabelConfig;
export interface InputCounterLocales {
    /** Accessible name of the button that decreases the value. */
    decreaseValue: string;
    /** Accessible name of the button that increases the value. */
    increaseValue: string;
    /** Accessible name of the value field when there is no label and no ariaProps.label. */
    counterValue: string;
}
/** The props of `wpp-input-counter`, all optional — published as `JSX.WppInputCounter`. */
interface WppInputCounterOwnProps {
    /**
     * ARIA attributes for the input, each as `aria-<key>`: `label` names it (without it and without a
     * label, it is named `locales.counterValue`), `describedby` is added to the message. `autocomplete` is
     * the input's own `autocomplete` (default `off`).
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the input once the counter has mounted, with the caret after the value.
     */
    autoFocus?: boolean;
    /**
     * Fades the whole counter, label and message included, to 40% opacity (`--wpp-opacity-40`) over its
     * idle look, unfilled, and disables the input and both buttons, which leave the tab order. A validation
     * border stays.
     */
    disabled?: boolean;
    /**
     * Rewrites the shown value: the input shows `String(value).replace(searchValue, replaceValue)`
     * (a thousands separator, a unit). The number in `value` and `wppChange` is unchanged.
     */
    format?: InputCounterFormat;
    /**
     * The label above the counter, 8 px over it, as `WppLabel` draws it (`text`, an info `icon` and
     * its `description`). Shown only when `text` is set; it then names the input.
     */
    labelConfig?: InputCounterLabelConfig;
    /**
     * Options for the tooltip of the label's info icon (tippy.js props). Default: positioned `fixed`.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The accessible names, to translate them: `decreaseValue` and `increaseValue` name the buttons
     * (default "Decrease value", "Increase value"), `counterValue` the input when it has no label nor
     * `ariaProps.label` (default "Counter value").
     */
    locales?: Partial<InputCounterLocales>;
    /**
     * The highest value: the plus button is disabled at it, and a typed value is clamped to it.
     */
    max?: number;
    /**
     * Cuts `helperText` to this many characters, with the whole text in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * A message 4 px under the counter, described to screen readers as the input's description. Its
     * colour and icon follow `helperTextType`.
     */
    helperText?: string;
    /**
     * `warning` or `error`: the counter's outer border turns Warning or Danger 400 (500 while hovered)
     * and the message takes that type. Unset: the border stays grey and the message neutral.
     */
    helperTextType?: InputMessageTypes;
    /**
     * The lowest value: the minus button is disabled at it, a typed value is clamped to it, and an
     * input left empty takes it when focus leaves the counter.
     */
    min?: number;
    /**
     * The input's `name`, and the `name` in `wppChange`'s detail. Not the accessible name: use
     * `labelConfig` or `ariaProps.label`.
     */
    name?: string;
    /**
     * Fires when focus leaves the counter - its input or a button - for outside it; `detail` is the
     * browser's `blur` event.
     */
    onWppBlur?: (event: WppInputCounterCustomEvent<FocusEvent>) => void;
    /**
     * Fires when a button, an arrow key or typing changes the value, and when an empty input takes
     * `min` on blur; `detail` is `{ value, name }`.
     */
    onWppChange?: (event: WppInputCounterCustomEvent<InputCounterChangeEventDetail>) => void;
    /**
     * Fires when the input gets focus; `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppInputCounterCustomEvent<FocusEvent>) => void;
    /**
     * Marks the input required and drops the label's "(Optional)".
     */
    required?: boolean;
    /**
     * `md`: a 196 x 40 px counter with 8 px corners and 40 x 40 px buttons. `sm`: 196 x 32 px with 6 px
     * corners and 32 x 32 px buttons. The 20 px icons and the text are the same in both.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * How much a button or an arrow key adds or takes away. A decimal step (`0.5`) rounds to its
     * decimals and lets the input take a decimal value.
     */
    step?: number;
    /**
     * Options for the message's tooltip (tippy.js props), shown when `maxHelperTextLength` cuts it.
     */
    tooltipConfig?: DropdownConfig;
    /**
     * The number shown. The counter changes it itself - buttons, typing, arrow keys - and takes a new
     * value passed in; read the current one from `wppChange` or the ref.
     */
    value?: number;
}
/**
 * The component's props: its own props (`JSX.WppInputCounter`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputCounterProps extends WppInputCounterOwnProps, Omit<WppBaseProps<HTMLWppInputCounterElement>, keyof WppInputCounterOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputCounter`). */
interface WppInputCounterElementProps {
    /**
     * Contains the counter `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the counter should be focused on page load
     */
    autoFocus: boolean;
    /**
     * If the counter is disabled.
     */
    disabled: boolean;
    /**
     * Defines the counter format number.
     */
    format: InputCounterFormat;
    /**
     * Indicates label config
     */
    labelConfig?: InputCounterLabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Localised accessible names for the buttons and for the value field when it has no label.
     */
    locales: Partial<InputCounterLocales>;
    /**
     * Defines the counter `max` value.
     */
    max: number;
    /**
     * Defines the counter message maximum length.
     */
    maxHelperTextLength?: number;
    /**
     * Defines the counter message.
     */
    helperText?: string;
    /**
     * Defines the counter message type.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the counter `min` value.
     */
    min: number;
    /**
     * Defines the counter name.
     */
    name?: string;
    /**
     * If the counter is required.
     */
    required: boolean;
    /**
     * Defines the counter size.
     */
    size: 'md' | 'sm';
    /**
     * Indicates the step of the counter.
     */
    step: number;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines the counter value.
     */
    value: number;
}
/** The component's ref methods. */
interface WppInputCounterMethods {
    /**
     * Method that sets focus on the native input.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppInputCounter` receives: its `detail`, dispatched on the element. */
export interface WppInputCounterCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInputCounterElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputCounter` (`JSX.WppInputCounter`, `docs/api/README.md` §1). */
        interface WppInputCounter extends WppInputCounterOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputCounter`); `HTMLWppInputCounterElement` extends it. */
        interface WppInputCounter extends Readonly<WppInputCounterElementProps>, WppInputCounterMethods {
        }
    }
}
declare global {
    /** What a `WppInputCounter` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputCounterElement extends WppElement<Components.WppInputCounter> {
    }
}
export {};
