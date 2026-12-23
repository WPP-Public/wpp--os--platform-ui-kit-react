# WppFloatingToolbar: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppFloatingToolbar` alone.

Kit and now: `WppFloatingToolbar` / `wpp-floating-toolbar` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **With `selectable`, each button carries `aria-pressed`** (`true` on the selected one, `false` on the others); without `selectable`, none does. The kit's buttons said nothing.
- **Every `ariaProps` key reaches the toolbar** as its `aria-*` attribute (`describedby` …), never over its `role` or `aria-orientation`; the kit read only `label` and `labelledby`.
- **Config errors are logged once per change of the config's value**: an inline `actionButtonsConfig={[...]}` (a new array every render) logs "must not exceed 7" or "needs an icon, a label, or both" once, not on every render. A click still calls the latest `onClick`.
