/**
 * The public types of `wpp-toggle` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BooleanFormControlEventDetail, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type ToggleValue = string | number;
export type ToggleChangeEvent = BooleanFormControlEventDetail<ToggleValue> & {
    name?: string;
};
export type ToggleLabelConfig = LabelConfig;
/** The props of `wpp-toggle`, all optional — published as `JSX.WppToggle`. */
interface WppToggleOwnProps {
    /**
     * ARIA attributes for the switch. `label` and `labelledby` name it while there is no
     * `labelConfig.text` (the text names it otherwise); every other key but `role` goes on it as its
     * `aria-*` attribute, e.g. `describedby` pointing at help text.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the switch when it mounts.
     */
    autoFocus?: boolean;
    /**
     * Turns the switch on: the track fills with `--wpp-color-background-brand` and the knob moves to the
     * right. Unless `controlled`, a click, Enter or Space changes it.
     */
    checked?: boolean;
    /**
     * Leaves `checked` to you: a click, Enter or Space changes nothing and fires no `onWppChange`.
     * Set `checked` yourself (from the root's `onClick`, for instance).
     */
    controlled?: boolean;
    /**
     * Disables the switch: it ignores clicks and keys and leaves the tab order, and the switch and its
     * label fade to `--wpp-opacity-40`.
     */
    disabled?: boolean;
    /**
     * The label 8 px right of the switch: its `text` (which also names the switch), an info `icon`,
     * the icon's tooltip `description` and `locales` (`optional`, the word in the brackets, and
     * `showInfo`, the info icon's name). Without `text`, no label shows.
     */
    labelConfig?: ToggleLabelConfig;
    /**
     * Options for the tooltip of the label's info icon - tippy.js props
     * (`https://atomiks.github.io/tippyjs/v6/all-props/`). By default it is positioned `fixed`.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The native input's `name`, also sent in `onWppChange`'s `detail`. Not its accessible name - use
     * `labelConfig.text` or `ariaProps.label` for that.
     */
    name?: string;
    /**
     * Fires when the switch loses focus, with the browser's `blur` event as `detail`.
     */
    onWppBlur?: (event: WppToggleCustomEvent<FocusEvent>) => void;
    /**
     * Fires when a click, Enter or Space turns the switch on or off - never while disabled or
     * `controlled` - with `{ value, checked, name }`, `checked` the new state.
     */
    onWppChange?: (event: WppToggleCustomEvent<ToggleChangeEvent>) => void;
    /**
     * Fires when the switch gets focus, with the browser's `focus` event as `detail`.
     */
    onWppFocus?: (event: WppToggleCustomEvent<FocusEvent>) => void;
    /**
     * Marks the native input required and drops the "(Optional)" the label shows beside its text
     * otherwise.
     */
    required?: boolean;
    /**
     * Kept for the API: `md` and `sm` draw the same 34 x 20 px switch, as in Figma, which has one size.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * The native input's `value`, also sent in `onWppChange`'s `detail`.
     */
    value?: ToggleValue;
}
/**
 * The component's props: its own props (`JSX.WppToggle`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppToggleProps extends WppToggleOwnProps, Omit<WppBaseProps<HTMLWppToggleElement>, keyof WppToggleOwnProps> {
}
/** The own props as the element exposes them (`Components.WppToggle`). */
interface WppToggleElementProps {
    /**
     * Contains the toggle `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the toggle should be focused on page load
     */
    autoFocus: boolean;
    /**
     * If the toggle is on.
     */
    checked: boolean;
    /**
     * If the toggle works as controlled component.
     */
    controlled: boolean;
    /**
     * If the toggle is disabled.
     */
    disabled: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: ToggleLabelConfig;
    /**
     * Tooltip config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Defines the toggle name.
     */
    name?: string;
    /**
     * If the toggle is required.
     */
    required: boolean;
    /**
     * Defines the toggle size.
     */
    size: 'md' | 'sm';
    /**
     * Defines the toggle value.
     */
    value: ToggleValue;
}
/** The component's ref methods. */
interface WppToggleMethods {
    /**
     * Method that sets focus on the native input.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppToggle` receives: its `detail`, dispatched on the element. */
export interface WppToggleCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppToggleElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppToggle` (`JSX.WppToggle`, `docs/api/README.md` §1). */
        interface WppToggle extends WppToggleOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppToggle`); `HTMLWppToggleElement` extends it. */
        interface WppToggle extends Readonly<WppToggleElementProps>, WppToggleMethods {
        }
    }
}
declare global {
    /** What a `WppToggle` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppToggleElement extends WppElement<Components.WppToggle> {
    }
}
export {};
