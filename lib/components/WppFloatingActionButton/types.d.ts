/**
 * The public types of `wpp-floating-action-button` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface FloatingActionButtonLocaleInterface {
    /**
     * Accessible name used when no `ariaProps.label` or `ariaProps.labelledby` is given. The button only
     * shows an icon, so without it assistive tech has nothing to announce.
     */
    label: string;
}
/** The props of `wpp-floating-action-button`, all optional — published as `JSX.WppFloatingActionButton`. */
interface WppFloatingActionButtonOwnProps {
    /** ARIA attributes for the native button — each key becomes its `aria-*` attribute. `label` names it (over `locales.label`), or `labelledby` with the ids of elements in your page. */
    ariaProps?: AriaProps;
    /** Focuses the button when it mounts. */
    autoFocus?: boolean;
    /** Disables the button: clicks and keys do nothing. With `loading` also set, it shows the loading state. */
    disabled?: boolean;
    /** Kept for compatibility: the button acts on its closest `<form>` only, so a form id here changes nothing. */
    form?: string;
    /** Kept for compatibility; changes nothing — the form submits with its own `action`. */
    formAction?: string;
    /** Kept for compatibility; changes nothing — the form submits with its own `enctype`. */
    formEncType?: 'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain';
    /** Kept for compatibility; changes nothing — the form submits with its own `method`. */
    formMethod?: 'get' | 'post';
    /** Kept for compatibility; changes nothing — the form validates as its own `novalidate` says. */
    formNoValidate?: boolean;
    /** Kept for compatibility; changes nothing — the form submits to its own `target`. */
    formTarget?: '_self' | '_blank' | '_parent' | '_top';
    /** If the component is in loading state: a spinner replaces the icon and the button cannot be pressed. Wins over `disabled`. */
    loading?: boolean;
    /**
     * The button's name when `ariaProps` gives none (`label`, default "Add"), for translation.
     */
    locales?: Partial<FloatingActionButtonLocaleInterface>;
    /** Set on the inner button; never sent with the form (it submits through a stand-in). */
    name?: string;
    /** `'submit'` submits and `'reset'` resets the closest `<form>`; `'button'` (default) does neither. */
    type?: 'button' | 'reset' | 'submit';
    /** Set on the inner button; never sent with the form (it submits through a stand-in). */
    value?: string;
}
/**
 * The component's props: its own props (`JSX.WppFloatingActionButton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppFloatingActionButtonProps extends WppFloatingActionButtonOwnProps, Omit<WppBaseProps<HTMLWppFloatingActionButtonElement>, keyof WppFloatingActionButtonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppFloatingActionButton`). */
interface WppFloatingActionButtonElementProps {
    /**
     * Contains the button `aria-` props.
     *
     * `labelledby` names elements in your own page: it reaches the native button as it is, so their
     * text becomes the button's name.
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
     * Defines the form to which the button belongs.
     */
    form?: string;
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
     * If the component is in loading state.
     */
    loading: boolean;
    /**
     * Localised strings. `label` names the button when `ariaProps` provides no `label` and its `labelledby`
     * ids name nothing. Precedence: ariaProps > locales > defaults.
     */
    locales?: Partial<FloatingActionButtonLocaleInterface>;
    /**
     * Defines the button name.
     */
    name?: string;
    /**
     * Defines the button type.
     */
    type: 'button' | 'reset' | 'submit';
    /**
     * Defines the button value.
     */
    value?: string;
}
/** The component's ref methods. */
interface WppFloatingActionButtonMethods {
    /**
     * Method that sets focus on the native button.
     */
    setFocus(): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppFloatingActionButton` (`JSX.WppFloatingActionButton`, `docs/api/README.md` §1). */
        interface WppFloatingActionButton extends WppFloatingActionButtonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppFloatingActionButton`); `HTMLWppFloatingActionButtonElement` extends it. */
        interface WppFloatingActionButton extends Readonly<WppFloatingActionButtonElementProps>, WppFloatingActionButtonMethods {
        }
    }
}
declare global {
    /** What a `WppFloatingActionButton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppFloatingActionButtonElement extends WppElement<Components.WppFloatingActionButton> {
    }
}
export {};
