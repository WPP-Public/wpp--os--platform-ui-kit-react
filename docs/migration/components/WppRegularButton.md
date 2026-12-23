# WppRegularButton: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppRegularButton` alone.

Kit and now: `WppButton` / `wpp-button` → `WppRegularButton` / `wpp-regular-button`

**To do**

- Rename `WppButton` → `WppRegularButton` (and `HTMLWppButtonElement` → `HTMLWppRegularButtonElement`, `WppButtonCustomEvent` → `WppRegularButtonCustomEvent`, `JSX.WppButton` / `Components.WppButton`, root class `.wpp-button` → `.wpp-regular-button`).
- `size` values: `s` → `sm`, `m` → `md`.

**Differences from the kit**

- **An icon-only primary button keeps no gap after its icon**: it is 8 px narrower than the kit's, the icon centred.
- **A bordered button (secondary variants) with a start icon is 1 px narrower**: its border is inside its padding, where the kit added it on top.

**Props kept that do nothing**: `formAction`, `formEncType`, `formMethod`, `formNoValidate`, `formTarget` (the form's own attributes apply; a submit still validates).
