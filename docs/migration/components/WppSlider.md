# WppSlider: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppSlider` alone.

Kit and now: `WppSlider` / `wpp-slider` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`.

**Differences from the kit**

- **`setFocus()` focuses the slider**: its typed field, or without one its first handle, with the focus ring. The kit's focused an element that took no focus, so nothing happened.
- **A typed negative number is read as one**: "-25" (the mask writes the minus sign as U+2212, or `maskOptions.minusSign`) sets -25. The kit read it as no number and moved the slider to 0.
- **Enter in a field applies its value**, as leaving the field does: the step at or below it, within the scale, then `wppChange`, focus staying in the field; leaving the field afterwards, with nothing typed since, applies nothing again. The kit applied a typed value only when the field lost focus.
- **A field emptied and left shows the slider's value again**, the value unchanged; the kit left the field empty.
