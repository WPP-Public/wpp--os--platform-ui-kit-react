# WppInlineEdit: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInlineEdit` alone.

Kit and now: `WppInlineEdit` / `wpp-inline-edit` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **`setFocus()` works**: it focuses the field in edit mode and the text in read mode. The kit's did nothing.
- **The field's own `helperTextType` is kept**: after a rejected `waitUntil` the field shows `helperTextType: 'error'` until the error clears, then the app's own value again. The kit wrote `undefined` over it.
- **No unnamed `role="group"`** wraps the text or the field: screen readers reach the read-mode button or the field directly.
