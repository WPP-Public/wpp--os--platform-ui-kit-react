# WppTopNavSticky: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppTopNavSticky` alone.

Kit and now: `WppStickyBar` / `wpp-sticky-bar` → `WppTopNavSticky` / `wpp-top-nav-sticky`

**To do**

- Rename `WppStickyBar` → `WppTopNavSticky` (and `HTMLWppStickyBarElement` → `HTMLWppTopNavStickyElement`, `WppStickyBarCustomEvent` → `WppTopNavStickyCustomEvent`, `JSX.WppStickyBar` / `Components.WppStickyBar`, root class `.wpp-sticky-bar` → `.wpp-top-nav-sticky`).
- `tabSize` values: `s` → `sm`, `m` → `md`.
- Types: `StickyBarButtonItem` → `TopNavStickyButtonItem`, `StickyBarLocales` → `TopNavStickyLocales`, `StickyBarTabItem` → `TopNavStickyTabItem`, `StickyBarVariants` → `TopNavStickyVariants`.
- `Z_INDEX.STICKY_BAR` → `Z_INDEX.TOP_NAV_STICKY`.

**Differences from the kit**

- **With tabs, the bar is 2 px taller**: 88 px with `sm` tabs (the kit's 86 px), 92 px with `md` tabs (the kit's 90 px), as its tabs follow `WppTabs`' heights.
- **Props apply as they change**: a new `zIndex` applies at once, and `buttons` show as soon as `variant` becomes `small`; the kit set `z-index` only on load, and arranged `buttons` only when they changed while `small`.
- **Too many buttons does not take the page down**: more than one primary, two secondary or one action button logs the kit's error (`console.error`) and shows no buttons, as the kit's did; it is not thrown.
- **The bar stays shown while focus is in it**: scrolled back above `scrollTreshold`, it hides only once focus leaves it; the kit's slid away with its control still focused.
