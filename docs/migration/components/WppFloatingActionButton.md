# WppFloatingActionButton: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppFloatingActionButton` alone.

Kit and now: `WppFloatingButton` / `wpp-floating-button` → `WppFloatingActionButton` / `wpp-floating-action-button`

**To do**

- Rename `WppFloatingButton` → `WppFloatingActionButton` (and `HTMLWppFloatingButtonElement` → `HTMLWppFloatingActionButtonElement`, `JSX.WppFloatingButton` / `Components.WppFloatingButton` → `JSX.WppFloatingActionButton` / `Components.WppFloatingActionButton`, root class `.wpp-floating-button` → `.wpp-floating-action-button`).
- Types: `FloatingButtonLocaleInterface` → `FloatingActionButtonLocaleInterface`.

**Differences from the kit**

- **`autoFocus` focuses the button on mount**; the kit's never did.
