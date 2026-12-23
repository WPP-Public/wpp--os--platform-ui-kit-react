# WppTree: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppTree` alone.

Kit and now: `WppTree` / `wpp-tree` (unchanged)

**To do**

- Remove code that depends on `recalculateTreeWidth()` (kept, but does nothing) or on `--wpp-tree-item-width` (no longer set): items fill the tree's width through CSS.

**Differences from the kit**

- **The item the arrow keys reach opens its cut title's tooltip** (`withItemsTruncation`), closing when they move on unless the pointer is over it. The tree keeps focus (`aria-activedescendant` names the item), so the kit's tooltip never opened from the keyboard.
- **A single tree with more than one item selected logs its error and shows "No result"** (`locales.nothingFound`); the kit threw the same error, which its runtime logged, leaving the tree empty. A React component that threw would take the page down.
- **An item's `iconsEnd` menu is never a button inside a button**: its more icon is the item's one actions button. The kit's sometimes left the menu's button inside the actions button (axe `nested-interactive`), with the same name twice.
- **Loading is announced**: a polite `role="status"` region, present all along, says `locales.loadingTree` ("Loading tree") while `loading` and is cleared after; the skeleton rows are not read. The kit's region appeared already filled, so nothing was announced.
- **A virtualised tree scrolls the item the keys move to into view**, even when its row is not drawn yet; the kit scrolled only rows already drawn, so focus could move out of sight.
- **A virtualised tree without a height of its own draws all its rows once they have height**; the kit's worked out its window before its container had a height and drew two rows until a scroll.
- **Escape closes an item's actions menu first**, focus back on the actions button; the next Escape returns to the tree. The kit's tree also took the menu's Escape, which could drop focus to the page.
