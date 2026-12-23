/**
 * The public types of `wpp-action-button` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-action-button`, all optional — published as `JSX.WppActionButton`. */
interface WppActionButtonOwnProps {
    /** ARIA attributes for the native button — each key becomes its `aria-*` attribute. */
    ariaProps?: AriaProps;
    /**
     * Focuses the button on page load. Matches the browser's `autofocus` attribute; prefer an explicit
     * `ref.current.setFocus()` call when you need to focus programmatically after load.
     */
    autoFocus?: boolean;
    /**
     * Disables the button: it ignores clicks and keys, and its text and icons take their disabled
     * colours. With `loading` also set, the spinner still shows.
     */
    disabled?: boolean;
    /**
     * The form the button belongs to: an `id` of a `<form>` element on the page, or an
     * `HTMLFormElement` reference. When omitted the button targets the nearest ancestor `<form>`.
     */
    form?: string | HTMLFormElement;
    /**
     * Replaces the content with a spinner and disables the button until it is turned off, so the
     * action cannot fire twice.
     */
    loading?: boolean;
    /**
     * Set on the inner button; never sent with the form (it submits with no submitter).
     * Not its accessible name — use `ariaProps.label` for that.
     */
    name?: string;
    /**
     * Controls what the button does when clicked. `'button'` (default): no native behaviour.
     * `'submit'`: submits the button's form. `'reset'`: resets the button's form.
     */
    type?: 'button' | 'reset' | 'submit';
    /**
     * Set on the inner button; never sent with the form (it submits with no submitter).
     */
    value?: string;
    /**
     * Controls the button's colour scheme. `'primary'`: brand-coloured text and icons. `'secondary'`: grey
     * text and icons. `'inverted'`: white text and icons, for use on dark surfaces.
     * `'destructive'`: danger-red text and icons for irreversible actions.
     */
    variant?: 'primary' | 'secondary' | 'inverted' | 'destructive';
}
/**
 * The component's props: its own props (`JSX.WppActionButton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppActionButtonProps extends WppActionButtonOwnProps, Omit<WppBaseProps<HTMLWppActionButtonElement>, keyof WppActionButtonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppActionButton`). */
interface WppActionButtonElementProps {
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
     * If the component is in loading state.
     */
    loading: boolean;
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
    /**
     * Defines the button style.
     */
    variant?: 'primary' | 'secondary' | 'inverted' | 'destructive';
}
/** The component's ref methods. */
interface WppActionButtonMethods {
    /**
     * Method that sets focus on the native button. The keyboard focus ring shows unless `focusVisible` is
     * false, which suits focus moved in response to a pointer press.
     */
    setFocus(options?: {
        focusVisible?: boolean;
    }): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppActionButton`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppActionButton extends WppActionButtonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppActionButton`); `HTMLWppActionButtonElement` extends it. */
        interface WppActionButton extends Readonly<WppActionButtonElementProps>, WppActionButtonMethods {
        }
    }
}
declare global {
    /** What a `WppActionButton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppActionButtonElement extends WppElement<Components.WppActionButton> {
    }
}
export {};
