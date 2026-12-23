/**
 * The public types of `wpp-checkbox` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BooleanFormControlEventDetail, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type CheckboxValue = string | number;
export type CheckboxChangeEvent = BooleanFormControlEventDetail<CheckboxValue> & {
    name?: string;
};
export type CheckboxLabelConfig = LabelConfig;
/** The props of `wpp-checkbox`, all optional — published as `JSX.WppCheckbox`. */
interface WppCheckboxOwnProps {
    /**
     * ARIA attributes for the native checkbox - each key becomes its `aria-*` attribute. Set `label`
     * when there is no visible label: it names the checkbox, over `labelConfig.text`.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the checkbox when it mounts.
     */
    autoFocus?: boolean;
    /**
     * Ticks the box: a brand fill (`--wpp-color-background-brand`) with a white tick. A click unticks
     * it (unless `controlled`); `indeterminate` wins over it while set.
     */
    checked?: boolean;
    /**
     * The checkbox never changes itself: a click, Enter or Space only fires `onWppChange` with the
     * state it would take, for you to pass back as `checked` and `indeterminate`.
     */
    controlled?: boolean;
    /**
     * Ignores clicks and keys and leaves the tab order: the whole checkbox, message included, fades to 40% opacity
     * (`--wpp-opacity-40`) and the cursor is `not-allowed`.
     */
    disabled?: boolean;
    /**
     * The mixed state: a brand dash on a pale brand fill (`--wpp-color-background-brand-subtlest`),
     * announced as "mixed". A click (uncontrolled) clears it and ticks the box.
     */
    indeterminate?: boolean;
    /**
     * The label 8 px to the right of the box: `text` (14 px regular; it also names the checkbox),
     * `icon` and `description` (an info icon with a tooltip) and `locales` (`optional`, the word in the
     * brackets, and `showInfo`, the info icon's name). Clicking the text
     * toggles the box. No `text`: no label.
     */
    labelConfig?: CheckboxLabelConfig;
    /**
     * The label's info-icon tooltip options (tippy.js, `https://atomiks.github.io/tippyjs/v6/all-props/`).
     * Default `{ popperOptions: { strategy: 'fixed' } }`.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Cuts `helperText` after this many characters, followed by ' ...', showing it in full in a
     * tooltip. Unset: it is cut where its box ends.
     */
    maxHelperTextLength?: number;
    /**
     * A validation message below the checkbox (a small inline message), which describes it for screen
     * readers. Empty: none.
     */
    helperText?: string;
    /**
     * The message's kind: `error` (red, and the checkbox invalid for screen readers) or `warning`
     * (orange), with its icon. Unset: plain text.
     */
    helperTextType?: InputMessageTypes;
    /**
     * The native checkbox's `name`, also sent in `onWppChange`'s detail. Not its accessible name.
     */
    name?: string;
    /**
     * Fires when the checkbox loses focus, with the browser's `blur` event. Does not bubble.
     */
    onWppBlur?: (event: WppCheckboxCustomEvent<FocusEvent>) => void;
    /**
     * Fires on a click, Enter or Space (never while disabled), with `{ value, checked, name }`: the
     * new state - in controlled mode the state it would take. Does not bubble.
     */
    onWppChange?: (event: WppCheckboxCustomEvent<CheckboxChangeEvent>) => void;
    /**
     * Fires when the checkbox gets focus, with the browser's `focus` event. Does not bubble.
     */
    onWppFocus?: (event: WppCheckboxCustomEvent<FocusEvent>) => void;
    /**
     * Marks the native checkbox required. Without it, a label shows `(Optional)` after its text.
     */
    required?: boolean;
    /**
     * Your value for this option, sent back in `onWppChange`'s detail. Shows nothing.
     */
    value?: CheckboxValue;
}
/** The `@internal` props: on the element, never in `JSX.WppCheckbox` — for this library's own components to pass. */
interface WppCheckboxInternalProps {
    /**
     * Create a component with role presentation
     */
    decorative?: boolean;
    /**
     * Indicates the avatar tab index.
     */
    index?: number;
    /**
     * Indicates custom classes to the checkbox
     */
    internalState?: string;
    /**
     * If 'true', the component has dark theme styles applied to it.
     */
    isDarkTheme?: boolean;
    /**
     * Hides the "(Optional)" marker because the surrounding group's label already carries it.
     * @internal - This prop is controlled by Checkbox Group
     */
    isGroupItem?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppCheckbox`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppCheckboxProps extends WppCheckboxOwnProps, WppCheckboxInternalProps, Omit<WppBaseProps<HTMLWppCheckboxElement>, keyof WppCheckboxOwnProps | keyof WppCheckboxInternalProps> {
}
/** The own props as the element exposes them (`Components.WppCheckbox`). */
interface WppCheckboxElementProps {
    /**
     * Contains the checkbox `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the checkbox should be focused on page load
     */
    autoFocus: boolean;
    /**
     * If the checkbox is selected.
     */
    checked: boolean;
    /**
     * If the checkbox is work as controlled component.
     */
    controlled: boolean;
    /**
     * Create a component with role presentation
     */
    decorative?: boolean;
    /**
     * If the checkbox is disabled.
     */
    disabled: boolean;
    /**
     * If the checkbox is indeterminate.
     */
    indeterminate: boolean;
    /**
     * Indicates the avatar tab index.
     */
    index: number;
    /**
     * Indicates custom classes to the checkbox
     */
    internalState?: string;
    /**
     * If 'true', the component has dark theme styles applied to it.
     */
    isDarkTheme?: boolean;
    /**
     * Hides the "(Optional)" marker because the surrounding group's label already carries it.
     * @internal - This prop is controlled by Checkbox Group
     */
    isGroupItem: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: CheckboxLabelConfig;
    /**
     * Tooltip config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Indicates input message maximum length
     */
    maxHelperTextLength?: number;
    /**
     * Indicates input message
     */
    helperText?: string;
    /**
     * Indicates input message type
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the checkbox name.
     */
    name?: string;
    /**
     * If the checkbox is required.
     */
    required: boolean;
    /**
     * Defines the checkbox value.
     */
    value: CheckboxValue;
}
/** The component's ref methods. */
interface WppCheckboxMethods {
    /**
     * Method that sets focus on the native input.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppCheckbox` receives: its `detail`, dispatched on the element. */
export interface WppCheckboxCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppCheckboxElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppCheckbox`, this library's `JSX.WppCheckbox` (`docs/api/README.md` §1). */
        interface WppCheckbox extends WppCheckboxOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppCheckbox`); `HTMLWppCheckboxElement` extends it. */
        interface WppCheckbox extends Readonly<WppCheckboxElementProps>, WppCheckboxMethods {
        }
    }
}
declare global {
    /** What a `WppCheckbox` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppCheckboxElement extends WppElement<Components.WppCheckbox> {
    }
}
export {};
