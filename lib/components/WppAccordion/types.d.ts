/**
 * The public types of `wpp-accordion` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type AccordionTabElements = 'wrapper' | 'slot';
export interface AccordionSectionChangeEventDetail {
    expanded: boolean;
}
/** The props of `wpp-accordion`, all optional — published as `JSX.WppAccordion`. */
interface WppAccordionOwnProps {
    /**
     * Ids for the accordion's own parts, so another control can refer to them: `labelledby` becomes
     * the header button's `id` and `controls` the content region's. They are not references to your
     * elements: use ids nothing else on the page has. Without them each accordion gets unique ids of
     * its own. Its other keys are not used.
     */
    ariaProps?: AriaProps;
    /**
     * Disables the header button: clicks and keys do nothing and it leaves the tab order. The title,
     * chevron and content turn grey, and the content ignores the pointer. Wins over
     * `expandedByDefault`: a disabled accordion starts collapsed.
     */
    disabled?: boolean;
    /**
     * Shows the content and turns the chevron down. The accordion keeps its own state: a click (or
     * Enter / Space) on the header toggles it and fires `onWppChange`, and a new value of this prop
     * replaces it.
     */
    expanded?: boolean;
    /**
     * Starts the accordion expanded, without the opening animation (not when `disabled`). Users can
     * still collapse it.
     */
    expandedByDefault?: boolean;
    /**
     * Fires when the header button loses focus; `detail` is the browser's `FocusEvent`.
     */
    onWppBlur?: (event: WppAccordionCustomEvent<FocusEvent>) => void;
    /**
     * Fires when the user expands or collapses the accordion from its header; `detail.expanded` is
     * the new state. Not fired when the `expanded` prop changes.
     */
    onWppChange?: (event: WppAccordionCustomEvent<AccordionSectionChangeEventDetail>) => void;
    /**
     * Fires when the header button gets focus; `detail` is the browser's `FocusEvent`.
     */
    onWppFocus?: (event: WppAccordionCustomEvent<FocusEvent>) => void;
    /**
     * The title's text style; the header row is 32 px tall at every size. `sm`: `body-sm-strong` (14 px).
     * `md`: `body-md-strong` (16 px). `lg`: `body-lg-strong` (18 px). `xl`: `heading-xl-base` (20 px).
     * `2xl`: `heading-2xl-base` (24 px).
     * Figma's size names; `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    /**
     * Draws a divider line under the accordion.
     */
    withDivider?: boolean;
    /**
     * Shows the `tags` slot right after the title, inside the header button. Without it the slot's
     * content is not shown.
     */
    withTag?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppAccordion`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppAccordionProps extends WppAccordionOwnProps, Omit<WppBaseProps<HTMLWppAccordionElement>, keyof WppAccordionOwnProps> {
}
/** The own props as the element exposes them (`Components.WppAccordion`). */
interface WppAccordionElementProps {
    /**
     * Contains the accordion `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If the component is disabled.
     */
    disabled: boolean;
    /**
     * If the component is expanded.
     */
    expanded: boolean;
    /**
     * If the component is expanded by default. Enabling this prop prevents users from expanding the accordion and removes the initial expansion animation.
     */
    expandedByDefault: boolean;
    /**
     * Defines the section size.
     */
    size: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    /**
     * If the component has a divider at the bottom.
     */
    withDivider: boolean;
    /**
     * If set to true, displays `Tag` next to the section. The tag must placed in the `.tags` slot.
     */
    withTag: boolean;
}
/** The component's ref methods. */
interface WppAccordionMethods {
    /**
     * Calculate the height of the content for the accordion.
     */
    updateHeight(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppAccordion` receives: its `detail`, dispatched on the element. */
export interface WppAccordionCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppAccordionElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppAccordion`, this library's `JSX.WppAccordion` (`docs/api/README.md` §1). */
        interface WppAccordion extends WppAccordionOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppAccordion`); `HTMLWppAccordionElement` extends it. */
        interface WppAccordion extends Readonly<WppAccordionElementProps>, WppAccordionMethods {
        }
    }
}
declare global {
    /** What a `WppAccordion` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppAccordionElement extends WppElement<Components.WppAccordion> {
    }
}
export {};
