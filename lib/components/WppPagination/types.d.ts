/**
 * The public types of `wpp-pagination` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface PaginationPageChangeEventDetail {
    page: number;
    itemsPerPage?: number;
}
export interface ItemsPerPageChangeEventDetail {
    itemsPerPage: number;
}
export interface PaginationChangeEventDetail {
    page: number;
    itemsPerPage: number;
}
export interface PaginationLocales {
    itemsPerPage: string;
    of: string;
    items: string;
    /**
     * Accessible name for the pagination navigation landmark. Defaults to 'Pagination'.
     */
    paginationLabel: string;
    /**
     * Accessible name for the previous-page control. Defaults to 'Previous page'.
     */
    previousPage: string;
    /**
     * Accessible name for the next-page control. Defaults to 'Next page'.
     */
    nextPage: string;
    /**
     * Accessible name for the page-number input shown above the page-select threshold.
     * Defaults to 'Page number'.
     */
    pageInputLabel: string;
    /**
     * Accessible name for a page button. Defaults to 'Page <number>'.
     */
    pageLabel: (page: number) => string;
}
export type PaginatonSelectTabElements = 'left-chevron' | 'right-chevron' | 'input';
/** The props of `wpp-pagination`, all optional — published as `JSX.WppPagination`. */
interface WppPaginationOwnProps {
    /**
     * The page shown, from 1: its button is selected (or the page field shows it) and the range
     * reads its items. Changes as the user picks a page, and goes back to 1 on a new per-page value.
     */
    activePageNumber?: number;
    /**
     * How many items there are in all: with the per-page value it gives the number of pages and the
     * range ("1-10 of 83 items"). `0` draws nothing.
     */
    count: number;
    /**
     * tippy.js options for the per-page list (https://atomiks.github.io/tippyjs/v6/all-props/),
     * over the select's own.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The per-page choices, in the "Items per page" list. With a single choice the label, select and
     * divider are left out and only the range shows.
     */
    itemsPerPage?: number[];
    /**
     * The texts, each over its English default: the label, the range's "of" and "items", and the
     * accessible names of the landmark, the chevrons, the page field and each page button.
     */
    locales?: Partial<PaginationLocales>;
    /**
     * Fires with the page and the per-page value when the user picks either - and once as it
     * renders, when it took the first of `itemsPerPage` because `selectedItemPerPage` was not set.
     */
    onWppChange?: (event: WppPaginationCustomEvent<PaginationChangeEventDetail>) => void;
    /**
     * The most pages shown as buttons: past it, the navigator shows a page-number field and the total
     * instead.
     */
    pageSelectThreshold?: number;
    /**
     * The per-page value at first; without it, the first of `itemsPerPage`. Changes as the user
     * picks another.
     */
    selectedItemPerPage?: number;
}
/**
 * The component's props: its own props (`JSX.WppPagination`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppPaginationProps extends WppPaginationOwnProps, Omit<WppBaseProps<HTMLWppPaginationElement>, keyof WppPaginationOwnProps> {
}
/** The own props as the element exposes them (`Components.WppPagination`). */
interface WppPaginationElementProps {
    /**
     * Defines the active page number.
     */
    activePageNumber: number;
    /**
     * Defines the total number of items.
     */
    count: number;
    /**
     * Dropdown config, under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Defines how many items to display per page. These options are displayed in a dropdown.
     */
    itemsPerPage: number[];
    /**
     * Indicates locales for pagination component
     */
    locales: Partial<PaginationLocales>;
    /**
     * Defines a threshold for pages to display. When the number of pages to display exceeds this value, the component displays a numeric selector instead of the page list.
     */
    pageSelectThreshold: number;
    /**
     * Defines a menu item that serves as the initial value.
     */
    selectedItemPerPage?: number;
}
/** The event an `onWpp*` prop of `WppPagination` receives: its `detail`, dispatched on the element. */
export interface WppPaginationCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppPaginationElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppPagination`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppPagination extends WppPaginationOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppPagination`); `HTMLWppPaginationElement` extends it. */
        interface WppPagination extends Readonly<WppPaginationElementProps> {
        }
    }
}
declare global {
    /** What a `WppPagination` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppPaginationElement extends WppElement<Components.WppPagination> {
    }
}
export {};
