# WppTreeItem: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppTreeItem` alone.

Kit and now: `WppTreeItem` / `wpp-tree-item` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **An item is named by its title alone and described by its end text or tag**: `aria-label` is `item.title`, and an `endContent` of type `text` or `tag` is its `aria-describedby`, so a screen reader says "Volkswagen, Due in 3 days". The kit's item took its name from everything it held (its title, its actions button's name, its end content, an open item's children): "Toyota Actions for Toyota". An end avatar or avatar group describes nothing: each is a control of its own.
- **A `WppTreeItem` without `search` renders**, its title plain; the kit's threw without one and drew nothing (only its own tree, which always sets `search`, avoided it).
- **An item with `isFocused` opens its cut title's tooltip** (`withItemsTruncation`) and closes it after, unless the pointer is over the row; the kit's tooltip never opened from a tree's arrow keys.

**Props kept that do nothing**: `text` (not drawn; the title is `item.title`).
