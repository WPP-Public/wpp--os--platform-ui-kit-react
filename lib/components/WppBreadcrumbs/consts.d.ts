import type { BreadcrumbsLocaleInterface } from './types.js';
/** The default texts: the landmark's name and the collapsed-items menu's, `locales` over them. */
export declare const BREADCRUMBS_LOCALES: BreadcrumbsLocaleInterface;
/**
 * With more items than this, the first stays, the last three show, and those
 * between go into the menu behind the "more" icon - five places in all, Figma's Items=Truncation.
 */
export declare const MAX_VISIBLE_ITEMS = 5;
