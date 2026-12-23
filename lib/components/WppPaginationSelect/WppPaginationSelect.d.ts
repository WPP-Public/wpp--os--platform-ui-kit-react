import type { WppPaginationSelectProps } from './types.js';
/**
 * WppPaginationSelect - the page navigator: previous and next chevrons around either a button per
 * page (up to `pageSelectThreshold`) or, past it, a page-number field and the total.
 *
 * Figma: `.Pagination / Page Bar` (1855:11648) - Type=Links (1855:11649) and Type=Input (1842:12337),
 * the bar `WppPagination` draws. The registry pointed at `.Pagination / Text Select` (780:2765),
 * which is `WppSelect`'s text select (the items-per-page control): moved there.
 *
 * The chevrons are the icons themselves, `role="button"`: focusable unless at a bound
 * (`aria-disabled`, out of the Tab order), and Enter or Space press them.
 *
 * API: `./types.ts`
 */
export declare const WppPaginationSelect: import("react").ForwardRefExoticComponent<WppPaginationSelectProps & import("react").RefAttributes<HTMLWppPaginationSelectElement>>;
