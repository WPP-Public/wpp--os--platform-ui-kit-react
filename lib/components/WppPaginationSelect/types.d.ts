/**
 * The public types of `wpp-pagination-select` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { PaginationPageChangeEventDetail } from '../WppPagination/types.js';
/** The props of `wpp-pagination-select`, all optional — published as `JSX.WppPaginationSelect`. */
interface WppPaginationSelectOwnProps {
    /**
     * The page shown, from 1. The component changes it itself as the user moves between pages (and
     * emits `wppChange`); a new value given here moves it there.
     */
    activePageNumber?: number;
    /**
     * The total number of items. With `itemsPerPage`, it gives the number of pages:
     * `Math.ceil(count / itemsPerPage)`.
     */
    count: number;
    /**
     * How many items each page shows. Divides `count` into pages, and comes back in each `wppChange`.
     */
    itemsPerPage?: number;
    /**
     * The next-page chevron's accessible name. Translate it: the default is English.
     */
    nextPageLabel?: string;
    /**
     * Fires when the user moves to another page - a page button, a chevron, or a number committed in
     * the page field - with the new `page` and the `itemsPerPage`.
     */
    onWppChange?: (event: WppPaginationSelectCustomEvent<PaginationPageChangeEventDetail>) => void;
    /**
     * The page field's accessible name (shown above `pageSelectThreshold`). Translate it: the default
     * is English.
     */
    pageInputLabel?: string;
    /**
     * Each page button's accessible name, from its number. Translate it: the default is English
     * (`Page 3`).
     */
    pageLabel?: (page: number) => string;
    /**
     * Up to this many pages, a button for each; above it, a page-number field and the total
     * (`[ 3 ] | 20`).
     */
    pageSelectThreshold?: number;
    /**
     * The previous-page chevron's accessible name. Translate it: the default is English.
     */
    previousPageLabel?: string;
}
/**
 * The component's props: its own props (`JSX.WppPaginationSelect`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppPaginationSelectProps extends WppPaginationSelectOwnProps, Omit<WppBaseProps<HTMLWppPaginationSelectElement>, keyof WppPaginationSelectOwnProps> {
}
/** The own props as the element exposes them (`Components.WppPaginationSelect`). */
interface WppPaginationSelectElementProps {
    /**
     * Defines the active page number.
     */
    activePageNumber: number;
    /**
     * Defines the total number of items.
     */
    count: number;
    /**
     * Defines how many items to display per page. The number of pages is calculated by dividing the total number of items by the number of itemsPerPage.
     */
    itemsPerPage: number;
    /**
     * Accessible name for the next-page control.
     */
    nextPageLabel: string;
    /**
     * Accessible name for the page-number input shown above the page-select threshold.
     */
    pageInputLabel: string;
    /**
     * Accessible name for a page button.
     */
    pageLabel: (page: number) => string;
    /**
     * Defines a threshold for pages to display. When the number of pages to display exceeds this value, the component displays a numeric selector instead of the page list.
     */
    pageSelectThreshold: number;
    /**
     * Accessible name for the previous-page control.
     */
    previousPageLabel: string;
}
/** The event an `onWpp*` prop of `WppPaginationSelect` receives: its `detail`, dispatched on the element. */
export interface WppPaginationSelectCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppPaginationSelectElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppPaginationSelect`, this library's `JSX.WppPaginationSelect` (`docs/api/README.md` §1). */
        interface WppPaginationSelect extends WppPaginationSelectOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppPaginationSelect`); `HTMLWppPaginationSelectElement` extends it. */
        interface WppPaginationSelect extends Readonly<WppPaginationSelectElementProps> {
        }
    }
}
declare global {
    /** What a `WppPaginationSelect` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppPaginationSelectElement extends WppElement<Components.WppPaginationSelect> {
    }
}
export {};
