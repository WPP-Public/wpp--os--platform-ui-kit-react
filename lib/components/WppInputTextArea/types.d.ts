/**
 * The public types of `wpp-input-text-area` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type InputTextAreaValue = string;
export type InputTextAreaChangeEventDetail = BaseFormControlEventDetail<InputTextAreaValue> & {
    name?: string;
};
export interface InputTextAreaLocales {
    charactersEntered: string;
    exceededByCharacters: string;
}
export type InputTextAreaLabelConfig = LabelConfig;
/** The props of `wpp-input-text-area`, all optional — published as `JSX.WppInputTextArea`. */
interface WppInputTextAreaOwnProps {
    /**
     * ARIA attributes for the native textarea - each key becomes its `aria-*` attribute, over the ones
     * the component sets (`describedby` and `labelledby` replace them). Give it `label` when there is no
     * `labelConfig`.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the textarea once, when it first renders. Draws nothing: the focus ring shows only after
     * a Tab.
     */
    autoFocus?: boolean;
    /**
     * Shows a "Characters: 4/400" counter at the right under the field. It turns `--wpp-color-foreground-warning`
     * from `warningThreshold` characters, and `--wpp-color-foreground-negative` past the limit, when the field is
     * also marked invalid. Typing is never blocked.
     */
    characterLimit?: number;
    /**
     * Disables the textarea: the label, field, message and counter fade to `--wpp-opacity-40` over the idle
     * look, unfilled; it takes no typing or focus.
     */
    disabled?: boolean;
    /**
     * The label 8 px above the field: its `text`, and the label's icon, description and locales (see
     * `WppLabel`). It shows "(Optional)" unless `required`. Without `text`, no label renders.
     */
    labelConfig?: InputTextAreaLabelConfig;
    /**
     * tippy.js options for the label's info tooltip (`labelConfig.icon` with a `description`): see
     * `https://atomiks.github.io/tippyjs/v6/all-props/`.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The counter's texts: `charactersEntered` (default `Characters`, shown before the count) and
     * `exceededByCharacters` (default `exceeded by`, read by screen readers past the limit).
     */
    locales?: Partial<InputTextAreaLocales>;
    /**
     * With `rows="stretch"` only: the height in px the field grows to before it scrolls.
     */
    maxHeight?: number;
    /**
     * Cuts `helperText` after this many characters, with the full text in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * A message under the field (`WppInlineMessage`), left of the counter, styled by `helperTextType`.
     * Screen readers read it as the field's description.
     */
    helperText?: string;
    /**
     * `warning`: a `--wpp-color-border-warning` border and a warning message. `error`: a `--wpp-color-border-negative`
     * border and an error message, and the field is marked invalid. Unset: the `--wpp-color-border-primary` border and
     * a plain message.
     */
    helperTextType?: InputMessageTypes;
    /**
     * The textarea's `name`, passed in `onWppChange`'s detail; also its id. Not its accessible name.
     */
    name?: string;
    /**
     * Emitted when the textarea loses focus.
     */
    onWppBlur?: (event: WppInputTextAreaCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when the textarea value changes.
     */
    onWppChange?: (event: WppInputTextAreaCustomEvent<InputTextAreaChangeEventDetail>) => void;
    /**
     * Emitted when the textarea is in focus.
     */
    onWppFocus?: (event: WppInputTextAreaCustomEvent<FocusEvent>) => void;
    /**
     * Text shown in `--wpp-color-foreground-tertiary` while the field is empty.
     */
    placeholder?: string;
    /**
     * Marks the field required (`required`, `aria-required`) and takes "(Optional)" off its label.
     */
    required?: boolean;
    /**
     * Unset: a 128 px high field that scrolls. A number: that many lines high. `stretch`: one line high,
     * growing with its text up to `maxHeight`.
     */
    rows?: number | 'stretch';
    /**
     * Kept for compatibility: `md` and `sm` draw the same field.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * The text in the field. Typing changes it (the element's `value` follows) and fires
     * `onWppChange`.
     */
    value?: InputTextAreaValue;
    /**
     * With `characterLimit`: from this many characters the counter turns `--wpp-color-foreground-warning`, until the limit
     * is passed.
     */
    warningThreshold?: number;
}
/**
 * The component's props: its own props (`JSX.WppInputTextArea`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputTextAreaProps extends WppInputTextAreaOwnProps, Omit<WppBaseProps<HTMLWppInputTextAreaElement>, keyof WppInputTextAreaOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputTextArea`). */
interface WppInputTextAreaElementProps {
    /**
     * Contains the textarea `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the input should be focused on page load
     */
    autoFocus: boolean;
    /**
     * Defines the textarea character limit.
     */
    characterLimit?: number;
    /**
     * If the textarea is disabled.
     */
    disabled: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: InputTextAreaLabelConfig;
    /**
     * Tooltip config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Indicates locales for textarea component
     */
    locales: Partial<InputTextAreaLocales>;
    /**
     * Defines the maximum height of the textarea. Accept only the number in pixels Note: working only with `rows="stretch"`
     */
    maxHeight?: number;
    /**
     * Defines a maximum length for the textarea threshold warning/error messages. Once a message exceeds `maxHelperTextLength`, it will be truncated, with the full message shown in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * Defines the textarea message.
     */
    helperText?: string;
    /**
     * Defines the textarea message type.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the textarea name.
     */
    name?: string;
    /**
     * Defines the textarea placeholder.
     */
    placeholder?: string;
    /**
     * If the textarea is required.
     */
    required: boolean;
    /**
     * Defines the textarea height in rows. `stretch` - textarea height will be stretched to fit content
     */
    rows: number | 'stretch';
    /**
     * Defines the textarea size.
     */
    size: 'md' | 'sm';
    /**
     * Defines the textarea value.
     */
    value: InputTextAreaValue;
    /**
     * Defines a char threshold after which users are notified that they are about to exceed `characterLimit`.
     */
    warningThreshold: number;
}
/** The component's ref methods. */
interface WppInputTextAreaMethods {
    /**
     * Method that returns current input value.
     */
    getValue(): Promise<InputTextAreaValue>;
    /**
     * Method that selects all the text in an element
     */
    select(): Promise<void>;
    /**
     * Method that sets focus on the native input. Pass `isOutlined` to show the keyboard focus ring.
     */
    setFocus(isOutlined?: boolean): Promise<void>;
    /**
     * Method that sets input value.
     */
    setValue(value: InputTextAreaValue): Promise<void>;
}
/** The event an `onWpp*` prop of `WppInputTextArea` receives: its `detail`, dispatched on the element. */
export interface WppInputTextAreaCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInputTextAreaElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputTextArea` (`docs/api/README.md` §1). */
        interface WppInputTextArea extends WppInputTextAreaOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputTextArea`); `HTMLWppInputTextAreaElement` extends it. */
        interface WppInputTextArea extends Readonly<WppInputTextAreaElementProps>, WppInputTextAreaMethods {
        }
    }
}
declare global {
    /** What a `WppInputTextArea` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputTextAreaElement extends WppElement<Components.WppInputTextArea> {
    }
}
export {};
