# WppBreadcrumbs: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppBreadcrumbs` alone.

Kit and now: `WppBreadcrumb` / `wpp-breadcrumb` → `WppBreadcrumbs` / `wpp-breadcrumbs`

**To do**

- Rename `WppBreadcrumb` → `WppBreadcrumbs` (and `HTMLWppBreadcrumbElement` → `HTMLWppBreadcrumbsElement`, `WppBreadcrumbCustomEvent` → `WppBreadcrumbsCustomEvent`, `JSX.WppBreadcrumb` / `Components.WppBreadcrumb`, root class `.wpp-breadcrumb` → `.wpp-breadcrumbs`).
- Types: `BreadcrumbItemEventDetails` → `BreadcrumbsItemEventDetails`, `BreadcrumbItemState` → `BreadcrumbsItemState`, `BreadcrumbLocaleInterface` → `BreadcrumbsLocaleInterface`, `WppBreadcrumbAriaProps` → `WppBreadcrumbsAriaProps`.

**Differences from the kit**

- **The current page is marked `aria-current="page"` without `nativeLink` too**, so screen readers announce the last item as the current page. The kit set it only on the `nativeLink` anchor.
- **A cut label is read whole**: its visible cut text ("Campaign ov…") is hidden from assistive technology, and the whole label sits beside it, visually hidden. The kit's was read cut, the whole label only in a tooltip.
- **Each separator is 28 px wide** (a 12 px chevron with 8 px either side), where the kit's took 32 px (a 16 px chevron): each item after the first sits 4 px further left per separator, and the trail is that much narrower.
