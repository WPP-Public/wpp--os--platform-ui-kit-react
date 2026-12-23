# WppToggle: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppToggle` alone.

Kit and now: `WppToggle` / `wpp-toggle` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`.
- Give a toggle with no label text `ariaProps.label`: it is no longer named "Show info" (the kit's leftover text), so without it the switch has no accessible name.

**Differences from the kit**

- **Holding Space or Enter toggles once**: one `wppChange`, the key's repeats ignored; the kit's toggled on every repeat.
- **Every `ariaProps` key but `role` goes on the switch**: `describedby`, for example; `label` and `labelledby` still name it only while there is no label text. The kit's switch took only `label` and `labelledby`.
- **`setFocus()` shows the keyboard focus ring**, as `WppCheckbox`'s and `WppRadio`'s do; the kit's showed none until a Tab key-up.

**Props kept that do nothing**: `size` (`sm` and `md` draw the same 34 x 20 px switch, as in the kit).
