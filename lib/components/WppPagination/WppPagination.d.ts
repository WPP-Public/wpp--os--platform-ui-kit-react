import type { WppPaginationProps } from './types.js';
/**
 * WppPagination - the bar under a list or table: "Items per page" with its text select and the
 * range of items shown on the left, the page navigator (`WppPaginationSelect`) on the right.
 *
 * Figma: Pagination (1857:11233) - Type=Links (1857:10454), a button per page, and Type=Input
 * (1857:11232), the page field past `pageSelectThreshold`. Its `Items Counter=Off` variants
 * (1928:10535, 1928:10566) draw nothing on the left, which no prop does: not built.
 *
 * `activePageNumber` and `selectedItemPerPage` are its own: a page or a per-page
 * choice changes them and fires `wppChange`; new props from the app replace them. With no
 * `selectedItemPerPage` it takes the first of `itemsPerPage` and says so with `wppChange` once.
 *
 * API: `./types.ts`
 */
export declare const WppPagination: import("react").ForwardRefExoticComponent<WppPaginationProps & import("react").RefAttributes<HTMLWppPaginationElement>>;
