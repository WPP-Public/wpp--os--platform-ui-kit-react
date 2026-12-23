# WppRadio: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppRadio` alone.

Kit and now: `WppRadio` / `wpp-radio` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`.

**Differences from the kit**

- **The label text names the radio** (`aria-label` on the input, from `labelConfig.text`); the kit's radio had no accessible name.
- **The native input lies over the drawn 20 × 20 px circle** (transparent), so a click on the circle is a click on the input; the kit's input was a 0 × 0 point beside the circle.
- **The label's info icon is a "Show info" button in the tab order**, its tooltip opening on the icon's own focus; the kit took it out of the tab order and opened the tooltip when the radio got keyboard focus.
- **Holding Space or Enter selects it once**: one `wppChange`, key repeats ignored; the kit's emitted `wppChange` on every repeat.
- Inside a `WppRadioGroup`, see also [its page](./WppRadioGroup.md).

**Props kept that do nothing**: `size` (`sm` and `md` draw the same 20 px circle, as the kit's).
