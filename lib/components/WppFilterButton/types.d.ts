/**
 * The public types of `wpp-filter-button` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-filter-button`, all optional — published as `JSX.WppFilterButton`. */
interface WppFilterButtonOwnProps {
    /**
     * ARIA attributes for the native button — each key becomes its `aria-*` attribute. Always set
     * `label`. When the counter is active, include the count in the label so screen readers announce
     * it: `ariaProps={{ label: 'Filters, 3 active' }}`.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the button on page load. Use sparingly; it moves keyboard focus away from the top of
     * the page.
     */
    autoFocus?: boolean;
    /**
     * When greater than zero, shows the active-filter count as `(N)` next to the label. `0` (the
     * default) hides the counter.
     */
    counter?: number;
    /**
     * Disables the button: it ignores clicks and keys, and its colours fade to the disabled palette.
     */
    disabled?: boolean;
    /**
     * The native button's `name` attribute, for identifying it in your own code. Not its accessible
     * name — use `ariaProps.label` for that.
     */
    name?: string;
}
/**
 * The component's props: its own props (`JSX.WppFilterButton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppFilterButtonProps extends WppFilterButtonOwnProps, Omit<WppBaseProps<HTMLWppFilterButtonElement>, keyof WppFilterButtonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppFilterButton`). */
interface WppFilterButtonElementProps {
    /**
     * Contains the button `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If the button should be in focus on page load.
     */
    autoFocus: boolean;
    /**
     * Defines the number of elements within a specific section.
     */
    counter: number;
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
interface WppFilterButtonMethods {
    /**
     * Method that sets focus on the native button.
     */
    setFocus(): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppFilterButton`, this library's `JSX.WppFilterButton` (`docs/api/README.md` §1). */
        interface WppFilterButton extends WppFilterButtonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppFilterButton`); `HTMLWppFilterButtonElement` extends it. */
        interface WppFilterButton extends Readonly<WppFilterButtonElementProps>, WppFilterButtonMethods {
        }
    }
}
declare global {
    /** What a `WppFilterButton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppFilterButtonElement extends WppElement<Components.WppFilterButton> {
    }
}
export {};
