/**
 * The public types of `wpp-back-to-top-button` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface BackToTopButtonLocaleInterface {
    /**
     * Accessible name used when no `ariaProps.label` or `ariaProps.labelledby` is given. The button only shows an arrow, so without it assistive tech has nothing to announce.
     */
    label: string;
}
/** The props of `wpp-back-to-top-button`, all optional — published as `JSX.WppBackToTopButton`. */
interface WppBackToTopButtonOwnProps {
    /**
     * ARIA attributes for the native button — each key becomes its `aria-*` attribute. `label`
     * names it (over `locales.label`), or `labelledby` with the ids of elements in your page.
     */
    ariaProps?: AriaProps;
    /**
     * The button's name when `ariaProps` gives none (`label`, default "Back to top"), for
     * translation: it shows only an arrow.
     */
    locales?: Partial<BackToTopButtonLocaleInterface>;
}
/**
 * The component's props: its own props (`JSX.WppBackToTopButton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppBackToTopButtonProps extends WppBackToTopButtonOwnProps, Omit<WppBaseProps<HTMLWppBackToTopButtonElement>, keyof WppBackToTopButtonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppBackToTopButton`). */
interface WppBackToTopButtonElementProps {
    /**
     * Contains the button `aria-` props.
     *
     * `labelledby` names elements in your own page: their text becomes the button's name.
     */
    ariaProps: AriaProps;
    /**
     * Localised strings. `label` names the button when `ariaProps` provides no `label` and its `labelledby`
     * ids name nothing, so passing other `aria-` props no longer drops the name. Precedence: ariaProps >
     * locales > defaults.
     */
    locales?: Partial<BackToTopButtonLocaleInterface>;
}
/** The component's ref methods. */
interface WppBackToTopButtonMethods {
    /**
     * Method that sets focus on the native button.
     */
    setFocus(): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppBackToTopButton`, this library's `JSX.WppBackToTopButton` (`docs/api/README.md` §1). */
        interface WppBackToTopButton extends WppBackToTopButtonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppBackToTopButton`); `HTMLWppBackToTopButtonElement` extends it. */
        interface WppBackToTopButton extends Readonly<WppBackToTopButtonElementProps>, WppBackToTopButtonMethods {
        }
    }
}
declare global {
    /** What a `WppBackToTopButton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppBackToTopButtonElement extends WppElement<Components.WppBackToTopButton> {
    }
}
export {};
