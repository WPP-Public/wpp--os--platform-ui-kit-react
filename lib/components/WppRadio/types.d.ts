/**
 * The public types of `wpp-radio` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BooleanFormControlEventDetail, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type RadioValue = string | number;
export type RadioChangeEvent = BooleanFormControlEventDetail<RadioValue> & {
    name?: string;
};
export type RadioLabelConfig = LabelConfig;
/** The props of `wpp-radio`, all optional — published as `JSX.WppRadio`. */
interface WppRadioOwnProps {
    /**
     * ARIA attributes for the native radio input - each key becomes its `aria-*` attribute. Set
     * `label` when there is no `labelConfig.text`: the circle alone has no name.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the radio's input when it mounts, without the keyboard-focus ring.
     */
    autoFocus?: boolean;
    /**
     * Selects the radio: a `--wpp-color-background-brand` circle with an 8 px `--wpp-color-foreground-on-brand`
     * dot. A click, Enter or Space selects
     * it; it never deselects itself - selecting another option and clearing this one is the app's job.
     * Inside a `WppRadioGroup` the group's `value` decides it instead, and the group clears the others.
     */
    checked?: boolean;
    /**
     * Disables the radio: it ignores clicks and keys and leaves the tab order. The circle and its label
     * keep their idle colours and fade to `--wpp-opacity-40`.
     */
    disabled?: boolean;
    /**
     * The label 8 px right of the circle: its `text` (`body-sm-base`, followed by "(Optional)" unless
     * `required`), and an optional info `icon` whose tooltip shows `description`. Clicking the text
     * selects the radio, and the text names it.
     */
    labelConfig?: RadioLabelConfig;
    /**
     * tippy.js options for the tooltip of the label's info icon (`labelConfig.icon`), e.g. its
     * `placement` (https://atomiks.github.io/tippyjs/v6/all-props/).
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Sent back as `detail.name` in `onWppChange`, to tell which set of options the radio belongs to.
     * Not its accessible name - use `labelConfig.text` or `ariaProps.label` for that.
     */
    name?: string;
    /**
     * Fires when the radio's input loses focus; `detail` is the browser's `blur` event.
     */
    onWppBlur?: (event: WppRadioCustomEvent<FocusEvent>) => void;
    /**
     * Fires on each click, Enter or Space on an enabled radio - an already selected one too - with
     * `detail` `{ value, checked: true, name }`. Not fired when `checked` changes through the prop.
     */
    onWppChange?: (event: WppRadioCustomEvent<RadioChangeEvent>) => void;
    /**
     * Fires when the radio's input gets focus; `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppRadioCustomEvent<FocusEvent>) => void;
    /**
     * Marks the input as required and drops the label's "(Optional)", shown by default. Inside a
     * `WppRadioGroup` the input is never required (the group is, when it is) and the label never shows
     * "(Optional)".
     */
    required?: boolean;
    /**
     * Kept for compatibility: `md` and `sm` draw the same 20 px circle.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * The value this option stands for, sent back as `detail.value` in `onWppChange`.
     */
    value?: RadioValue;
}
/** The `@internal` props: on the element, never in `JSX.WppRadio` — for this library's own components to pass. */
interface WppRadioInternalProps {
    /**
     * Create a component with role presentation
     */
    decorative?: boolean;
    /**
     * Indicates the avatar tab index.
     */
    index?: number;
    /**
     * Indicates custom classes to the radio
     */
    internalState?: string;
    /**
     * Hides the "(Optional)" marker because the surrounding group's label already carries it, and keeps `required` off the native input because the group, not each radio, is what is required.
     * @internal - This prop is controlled by Radio Group
     */
    isGroupItem?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppRadio`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppRadioProps extends WppRadioOwnProps, WppRadioInternalProps, Omit<WppBaseProps<HTMLWppRadioElement>, keyof WppRadioOwnProps | keyof WppRadioInternalProps> {
}
/** The own props as the element exposes them (`Components.WppRadio`). */
interface WppRadioElementProps {
    /**
     * Contains the radio `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the radio should be focused on page load
     */
    autoFocus: boolean;
    /**
     * If the radio is selected.
     */
    checked: boolean;
    /**
     * Create a component with role presentation
     */
    decorative?: boolean;
    /**
     * If the radio is disabled.
     */
    disabled: boolean;
    /**
     * Indicates the avatar tab index.
     */
    index: number;
    /**
     * Indicates custom classes to the radio
     */
    internalState?: string;
    /**
     * Hides the "(Optional)" marker because the surrounding group's label already carries it, and keeps `required` off the native input because the group, not each radio, is what is required.
     * @internal - This prop is controlled by Radio Group
     */
    isGroupItem: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: RadioLabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Defines the radio name.
     */
    name?: string;
    /**
     * If the radio is required.
     */
    required: boolean;
    /**
     * Defines the radio size.
     */
    size: 'md' | 'sm';
    /**
     * Defines the radio value.
     */
    value: RadioValue;
}
/** The component's ref methods. */
interface WppRadioMethods {
    /**
     * Method that sets focus on the native input.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppRadio` receives: its `detail`, dispatched on the element. */
export interface WppRadioCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppRadioElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppRadio` (`docs/api/README.md` §1). */
        interface WppRadio extends WppRadioOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppRadio`); `HTMLWppRadioElement` extends it. */
        interface WppRadio extends Readonly<WppRadioElementProps>, WppRadioMethods {
        }
    }
}
declare global {
    /** What a `WppRadio` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppRadioElement extends WppElement<Components.WppRadio> {
    }
}
export {};
