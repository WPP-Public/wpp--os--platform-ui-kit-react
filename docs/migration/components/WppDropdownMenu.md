# WppDropdownMenu: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppDropdownMenu` alone.

Kit and now: `WppMenuContext` / `wpp-menu-context` → `WppDropdownMenu` / `wpp-dropdown-menu`

**To do**

- Rename `WppMenuContext` → `WppDropdownMenu` (and `HTMLWppMenuContextElement` → `HTMLWppDropdownMenuElement`, `WppMenuContextCustomEvent` → `WppDropdownMenuCustomEvent`, `JSX.WppMenuContext` / `Components.WppMenuContext` → `JSX.WppDropdownMenu` / `Components.WppDropdownMenu`, root class `.wpp-menu-context` → `.wpp-dropdown-menu`).
- Class `wpp-menu-context-wrapper` → `wpp-dropdown-menu-wrapper`.
- CSS variables `--wpp-menu-context-*` → `--wpp-dropdown-menu-*`, and `--custom-menu-context-width` → `--custom-dropdown-menu-width` (§5.8).
- Code that read `trigger.ariaProps.expanded` / `haspopup` must read `aria-expanded` / `aria-haspopup` on the trigger's native control: `trigger.ariaProps` is no longer written.

**Differences from the kit**

- **The menu state is set on the trigger's native control**: with an Open Next component as the trigger (a `WppRegularButton`), `aria-haspopup`, `aria-expanded` and the rest of `ariaProps` go on the control inside it; its `ariaProps` stays as the app passed it.
- **The menu is named by its trigger**: `aria-labelledby` on the menu points at what opens it (the trigger's control, a submenu's row), which gets an id if it has none. The kit's menu had no name.
- **A menu item is the `menuitem` alone**: a `WppListItem` in a menu makes its own `ul` and `li` presentational. The kit's read as a list of one item inside each menu item.
- **An item chosen with the mouse puts focus back on the trigger**, as a keyboard choice does: the menu and every submenu above the item close, and the top menu's trigger takes focus without a focus ring (only when focus was in the menus or lost). The kit left focus inside the hidden popup.
- **Escape right after the keyboard opens a menu leaves focus on the trigger**; the kit moved it into the closing menu, so focus fell to the page.
- **A nested submenu opens beside its row** (`right-start`, 8 px above the row's top); the kit placed it against the outer submenu's top.
