/**
 * The public types of `wpp-card-expandable` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface CardExpandableSectionChangeEventDetail {
    expanded: boolean;
}
/** The props of `wpp-card-expandable`, all optional — published as `JSX.WppCardExpandable`. */
interface WppCardExpandableOwnProps {
    /**
     * Opens the card on its first render, without the opening animation, and leaves it to the user
     * from then on. Use it when you do not control the open state; it also sets `isExpanded`.
     */
    expandedByDefault?: boolean;
    /**
     * Opens or closes the card. The card follows each change of this prop; the user can still toggle
     * it from the header, which fires `wppChange` but leaves this value as you set it.
     */
    isExpanded?: boolean;
    /**
     * Emitted when the header button loses focus. `detail` is the browser's `blur` event.
     */
    onWppBlur?: (event: WppCardExpandableCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when the user opens or closes the card from its header. `detail.expanded` is the new state.
     */
    onWppChange?: (event: WppCardExpandableCustomEvent<CardExpandableSectionChangeEventDetail>) => void;
    /**
     * Emitted when the header button receives focus. `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppCardExpandableCustomEvent<FocusEvent>) => void;
    /**
     * The card's padding and its header's text style. Closed, the 640 px card is 38 px tall (`sm`), 48
     * (`md`), 68 (`lg`), 80 (`xl`) or 96 px (`2xl`), its header 12, 16, 24, 32 or 40 px from the left edge.
     * Figma's names: `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    /**
     * `primary`: a white card with a small shadow, for a page background. `secondary`: a light grey
     * card with no shadow, for use on another card.
     */
    variant?: 'primary' | 'secondary';
}
/**
 * The component's props: its own props (`JSX.WppCardExpandable`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppCardExpandableProps extends WppCardExpandableOwnProps, Omit<WppBaseProps<HTMLWppCardExpandableElement>, keyof WppCardExpandableOwnProps> {
}
/** The own props as the element exposes them (`Components.WppCardExpandable`). */
interface WppCardExpandableElementProps {
    /**
     * If `true`, the component is expanded by default. This prop should be used if you are not interested in controlling expanded state, but you need accordion to be opened at first render.
     */
    expandedByDefault: boolean;
    /**
     * If `true`, the component is expanded
     */
    isExpanded: boolean;
    /**
     * Indicates expandable card size
     */
    size: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    /**
     * Indicates the variant of the card.
     */
    variant: 'primary' | 'secondary';
}
/** The event an `onWpp*` prop of `WppCardExpandable` receives: its `detail`, dispatched on the element. */
export interface WppCardExpandableCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppCardExpandableElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppCardExpandable` (`docs/api/README.md` §1). */
        interface WppCardExpandable extends WppCardExpandableOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppCardExpandable`); `HTMLWppCardExpandableElement` extends it. */
        interface WppCardExpandable extends Readonly<WppCardExpandableElementProps> {
        }
    }
}
declare global {
    /** What a `WppCardExpandable` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppCardExpandableElement extends WppElement<Components.WppCardExpandable> {
    }
}
export {};
