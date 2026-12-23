import type { WppBreadcrumbsProps } from './types.js';
/**
 * WppBreadcrumbs - the trail of pages to the current one, each a link but the last, or a single
 * back button (`backBtnLabel`). As Figma 5.0's Breadcrumbs (17542:24259): body/sm on a
 * 20 px row, items padding/md either side of a 12 px foreground/tertiary chevron. With more than five
 * items, those between the first and the last three go into a menu behind a "more" icon (Items=Truncation).
 *
 * Its items are a `span` with `role="link"` that emits `wppChange` (the app routes), or
 * with `nativeLink` an `a` the browser follows. A label longer than `maxLabelLength` is cut and
 * shown whole in a tooltip; the current page is never a Tab stop.
 */
export declare const WppBreadcrumbs: import("react").ForwardRefExoticComponent<WppBreadcrumbsProps & import("react").RefAttributes<HTMLWppBreadcrumbsElement>>;
