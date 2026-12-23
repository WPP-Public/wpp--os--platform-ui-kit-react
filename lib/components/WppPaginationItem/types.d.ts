/**
 * The public types of `wpp-pagination-item` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { PaginationPageChangeEventDetail } from '../WppPagination/types.js';
/** The props of `wpp-pagination-item`, all optional — published as `JSX.WppPaginationItem`. */
interface WppPaginationItemOwnProps {
    /**
     * The page number the item shows, and the `page` its `wppPageChange` event reports.
     */
    number: number;
    /**
     * Fires when the item is clicked, or Enter or Space is pressed on it - selected or not - with
     * `{ page: number }`.
     */
    onWppPageChange?: (event: WppPaginationItemCustomEvent<PaginationPageChangeEventDetail>) => void;
    /**
     * Gives the item its accessible name from its page number: `Page 3` by default. Pass a
     * translated one; it changes nothing on screen.
     */
    pageLabel?: (page: number) => string;
    /**
     * Marks the current page: a `--wpp-color-background-brand-subtlest` fill and a
     * `--wpp-color-foreground-brand` number in `body-sm-accent`, and `aria-current="page"`. Unselected, the
     * number is `--wpp-color-foreground-secondary` in `body-sm-base` and the item takes a grey layer on hover
     * and press.
     */
    selected?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppPaginationItem`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppPaginationItemProps extends WppPaginationItemOwnProps, Omit<WppBaseProps<HTMLWppPaginationItemElement>, keyof WppPaginationItemOwnProps> {
}
/** The own props as the element exposes them (`Components.WppPaginationItem`). */
interface WppPaginationItemElementProps {
    /**
     * Indicates current page number
     */
    number: number;
    /**
     * Accessible name for the page button.
     */
    pageLabel: (page: number) => string;
    /**
     * If `true`, the component is selected
     */
    selected: boolean;
}
/** The event an `onWpp*` prop of `WppPaginationItem` receives: its `detail`, dispatched on the element. */
export interface WppPaginationItemCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppPaginationItemElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppPaginationItem` (`JSX.WppPaginationItem`, `docs/api/README.md` §1). */
        interface WppPaginationItem extends WppPaginationItemOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppPaginationItem`); `HTMLWppPaginationItemElement` extends it. */
        interface WppPaginationItem extends Readonly<WppPaginationItemElementProps> {
        }
    }
}
declare global {
    /** What a `WppPaginationItem` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppPaginationItemElement extends WppElement<Components.WppPaginationItem> {
    }
}
export {};
