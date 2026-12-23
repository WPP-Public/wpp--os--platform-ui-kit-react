# WppAvatar: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppAvatar` alone.

Kit and now: `WppAvatar` / `wpp-avatar` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg` (the root keeps its `size-s` / `size-m` / `size-l` classes).

**Differences from the kit**

- **An avatar showing an icon is named by its `name`** when no `ariaProps.label` is given; the kit's was a button with no name. Initials are still named by their letter, a picture by its alternative text, a `+N` count by its text.
- **Every `ariaProps` key reaches the avatar** (`describedby`, `haspopup` …). The kit used only `label`.
- **Its texts can be translated**: `locales` (`AvatarLocalesType`, optional) holds `imageAlt(name)`, the picture's alternative text, and `tooltipLabel(name)`, the tooltip trigger's name; the defaults are the kit's fixed English (`<name> - avatar`, `User: <name>`).
