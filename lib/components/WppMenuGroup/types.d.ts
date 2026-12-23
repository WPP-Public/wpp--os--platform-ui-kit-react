/**
 * The public types of `wpp-menu-group` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-menu-group`, all optional — published as `JSX.WppMenuGroup`. */
interface WppMenuGroupOwnProps {
    /**
     * The group's title, shown above its items in uppercase `2xs` text: a 32 px row, the text 12 px from
     * its top and 8 px in, the first item 4 px below. It is also the group's accessible name. Without it,
     * nothing is drawn above the items.
     */
    header?: string;
    /**
     * Draws a 1 px divider 8 px below the last item, with 4 px after it (8 px to the next item in a menu). With no `header`, the group is
     * also hidden from assistive technology as a group: its items read as part of the surrounding list.
     */
    withDivider?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppMenuGroup`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppMenuGroupProps extends WppMenuGroupOwnProps, Omit<WppBaseProps<HTMLWppMenuGroupElement>, keyof WppMenuGroupOwnProps> {
}
/** The own props as the element exposes them (`Components.WppMenuGroup`). */
interface WppMenuGroupElementProps {
    /**
     * Defines the header message.
     */
    header?: string;
    /**
     * If a divider is displayed.
     */
    withDivider?: boolean;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppMenuGroup`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppMenuGroup extends WppMenuGroupOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppMenuGroup`); `HTMLWppMenuGroupElement` extends it. */
        interface WppMenuGroup extends Readonly<WppMenuGroupElementProps> {
        }
    }
}
declare global {
    /** What a `WppMenuGroup` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppMenuGroupElement extends WppElement<Components.WppMenuGroup> {
    }
}
export {};
