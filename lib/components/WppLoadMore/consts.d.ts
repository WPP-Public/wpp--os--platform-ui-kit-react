/**
 * The defaults for `wpp-load-more`. Not re-exported from the package entry.
 */
import type { LoadMoreLocales } from './types.js';
/** The default locales: the button's text and the progress text, `locales` over them. */
export declare const LOCALES_DEFAULTS: LoadMoreLocales;
/** `totalItems` when unset. */
export declare const TOTAL_ITEMS = 100;
/** `itemsLoaded` when unset. */
export declare const ITEMS_LOADED = 0;
/** `incrementBy` when unset. */
export declare const INCREASE_BY = 10;
/** The progress bar's width in px: Figma's bar is 200 px wide (Progress indication=On, 51966:43570). */
export declare const PROGRESS_WIDTH = 200;
