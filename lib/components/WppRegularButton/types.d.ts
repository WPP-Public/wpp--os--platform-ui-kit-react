/**
 * The public types of `wpp-regular-button` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-regular-button`, all optional — published as `JSX.WppRegularButton`. */
interface WppRegularButtonOwnProps {
    /**
     * ARIA attributes for the native button — each key becomes its `aria-*` attribute. When
     * `isMenuBtn` is true, `haspopup` defaults to `'menu'`; override it here to change it.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the button on mount.
     */
    autoFocus?: boolean;
    /**
     * Disables the button: it ignores clicks and keys, leaves the tab order, and is drawn in its
     * variant's disabled colours (a paler fill, or a paler outline and label).
     */
    disabled?: boolean;
    /**
     * The form a `submit` or `reset` button acts on — an id or the `<form>` element itself. Without it,
     * the closest `<form>` around the button.
     */
    form?: string | HTMLFormElement;
    /**
     * Kept for API compatibility, with no effect: the button submits through the form's own `action`
     * (`docs/api/README.md` §2.7).
     */
    formAction?: string;
    /**
     * Kept for API compatibility, with no effect: the form's own `enctype` applies
     * (`docs/api/README.md` §2.7).
     */
    formEncType?: 'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain';
    /**
     * Kept for API compatibility, with no effect: the form's own `method` applies
     * (`docs/api/README.md` §2.7).
     */
    formMethod?: 'get' | 'post';
    /**
     * Kept for API compatibility, with no effect: a submit still validates the form first
     * (`docs/api/README.md` §2.7).
     */
    formNoValidate?: boolean;
    /**
     * Kept for API compatibility, with no effect: the form's own `target` applies
     * (`docs/api/README.md` §2.7).
     */
    formTarget?: '_self' | '_blank' | '_parent' | '_top';
    /**
     * Redraws the button for a dark surface — `primary` and `secondary` only (ignored on the
     * destructive variants): `primary` becomes a white fill with a dark label; `secondary` a dark
     * (grey-900) fill with a white outline and label.
     */
    inverted?: boolean;
    /**
     * Makes the button a menu trigger: it is announced as opening a menu (`aria-haspopup="menu"`,
     * which `ariaProps.haspopup` overrides). On `primary` it also shows a fixed down chevron in place of
     * the `icon-end` slot; other variants show no chevron.
     */
    isMenuBtn?: boolean;
    /**
     * Shows a spinner in place of the label and icons — the button keeps its width — and disables it
     * until turned off, so the action cannot fire twice.
     */
    loading?: boolean;
    /**
     * Set on the native button but never sent with the form (`docs/api/README.md` §2.7). Not the
     * accessible name — use `ariaProps.label` for that.
     */
    name?: string;
    /**
     * Emitted when the button loses focus. Its `detail` is the browser's `FocusEvent`.
     */
    onWppBlur?: (event: WppRegularButtonCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when the button receives focus. Its `detail` is the browser's `FocusEvent`.
     */
    onWppFocus?: (event: WppRegularButtonCustomEvent<FocusEvent>) => void;
    /**
     * `md`: 40 px tall with 20 px side padding and 8 px corners. `sm`: 32 px tall with 16 px side padding
     * and 6 px corners. The text and icons are the same size in both.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * What a click does to the button's form (see `form`): `'submit'` submits it, after validating it;
     * `'reset'` resets its fields; `'button'` (the default) does neither.
     */
    type?: 'button' | 'reset' | 'submit';
    /**
     * Set on the native button but never sent with the form (`docs/api/README.md` §2.7).
     */
    value?: string;
    /**
     * Visual style. `primary`: solid brand fill; `secondary`: outlined; `destructive`: solid danger
     * fill; `destructive-secondary`: outlined danger; add `inverted` to `primary` or `secondary` for
     * dark-surface use.
     */
    variant?: 'primary' | 'secondary' | 'destructive' | 'destructive-secondary';
}
/**
 * The component's props: its own props (`JSX.WppRegularButton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppRegularButtonProps extends WppRegularButtonOwnProps, Omit<WppBaseProps<HTMLWppRegularButtonElement>, keyof WppRegularButtonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppRegularButton`). */
interface WppRegularButtonElementProps {
    /**
     * Contains the button `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If the button should be in focus on page load.
     */
    autoFocus: boolean;
    /**
     * If the component is disabled.
     */
    disabled: boolean;
    /**
     * Defines the form to which the button belongs. Accepts id of form or FormElement reference
     */
    form?: string | HTMLFormElement;
    /**
     * Defines where to send the form-data when the form is submitted. Only for buttons with `type="submit"`.
     */
    formAction?: string;
    /**
     * Defines how to encode the form-data before sending it to the server. Only for buttons with `type="submit"`.
     */
    formEncType?: 'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain';
    /**
     * Defines which HTTP method to use when sending the form-data. Only for buttons with `type="submit"`.
     */
    formMethod?: 'get' | 'post';
    /**
     * If the form-data is validated after submission. Only for buttons with `type="submit"`.
     */
    formNoValidate: boolean;
    /**
     * Defines where to display a response after form submission. Only for buttons with `type="submit"`.
     */
    formTarget?: '_self' | '_blank' | '_parent' | '_top';
    /**
     * If the component is inverted. This prop can only be used together with the following variants: "primary" and "secondary".
     */
    inverted: boolean;
    /**
     * In case this property is true, the button will render a chevron icon on the right. The downward chevron is fixed and cannot be updated. Note: This property should be used only for the primary variant. It also sets `aria-haspopup="menu"` by default.
     */
    isMenuBtn: boolean;
    /**
     * If the component is in loading state.
     */
    loading: boolean;
    /**
     * Defines the button name.
     */
    name?: string;
    /**
     * Defines the button size. Setting this attribute changes the button height and padding.
     */
    size: 'md' | 'sm';
    /**
     * Defines the button type.
     */
    type: 'button' | 'reset' | 'submit';
    /**
     * Defines the button value. This property should be used only when the button is placed inside a form.
     */
    value?: string;
    /**
     * Defines the button type.
     */
    variant: 'primary' | 'secondary' | 'destructive' | 'destructive-secondary';
}
/** The component's ref methods. */
interface WppRegularButtonMethods {
    /**
     * Method that sets focus on the native button. The keyboard focus ring shows unless `focusVisible` is
     * false, which suits focus moved in response to a pointer press.
     */
    setFocus(options?: {
        focusVisible?: boolean;
    }): Promise<void>;
}
/** The event an `onWpp*` prop of `WppRegularButton` receives: its `detail`, dispatched on the element. */
export interface WppRegularButtonCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppRegularButtonElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppRegularButton`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppRegularButton extends WppRegularButtonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppRegularButton`); `HTMLWppRegularButtonElement` extends it. */
        interface WppRegularButton extends Readonly<WppRegularButtonElementProps>, WppRegularButtonMethods {
        }
    }
}
declare global {
    /** What a `WppRegularButton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppRegularButtonElement extends WppElement<Components.WppRegularButton> {
    }
}
export {};
