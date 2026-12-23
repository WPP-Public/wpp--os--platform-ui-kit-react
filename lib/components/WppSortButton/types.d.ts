/**
 * The public types of `wpp-sort-button` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-sort-button`, all optional — published as `JSX.WppSortButton`. */
interface WppSortButtonOwnProps {
    /**
     * ARIA attributes for the native button — each key becomes its `aria-*` attribute. Add
     * `label` when the button has no visible text context, `haspopup` and `expanded` when it
     * opens a menu.
     */
    ariaProps?: AriaProps;
    /**
     * If the button should be in focus on page load.
     */
    autoFocus?: boolean;
    /**
     * Disables the button: it ignores clicks and keys and the border, icon and text fade to their
     * disabled tokens.
     */
    disabled?: boolean;
    /**
     * The native button's `name` attribute, for identifying it in your own code.
     */
    name?: string;
}
/**
 * The component's props: its own props (`JSX.WppSortButton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSortButtonProps extends WppSortButtonOwnProps, Omit<WppBaseProps<HTMLWppSortButtonElement>, keyof WppSortButtonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppSortButton`). */
interface WppSortButtonElementProps {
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
     * Defines the button name.
     */
    name?: string;
}
/** The component's ref methods. */
interface WppSortButtonMethods {
    /**
     * Method that sets focus on the native button.
     */
    setFocus(): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSortButton` (`JSX.WppSortButton`, `docs/api/README.md` §1). */
        interface WppSortButton extends WppSortButtonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSortButton`); `HTMLWppSortButtonElement` extends it. */
        interface WppSortButton extends Readonly<WppSortButtonElementProps>, WppSortButtonMethods {
        }
    }
}
declare global {
    /** What a `WppSortButton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSortButtonElement extends WppElement<Components.WppSortButton> {
    }
}
export {};
