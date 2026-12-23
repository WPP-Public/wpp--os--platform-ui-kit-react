# WppInput: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInput` alone.

Kit and now: `WppInput` / `wpp-input` (unchanged)

**To do**

- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md` (default `md`).
- Remove prop `onWppChangeExtra` (deprecated) and its type `WppChangeExtraEventDetail`; use `onWppChange`: `detail.value` is the formatted value (the old `formatted`) and, when `maskOptions` applies, `detail.rawValue` the value without the mask (the old `raw`). Without `maskOptions` there is no `rawValue`: a `type: 'tel'` app that read `raw` strips the separators itself.
- Remove slot `icon-end` (deprecated): only the clear icon sits at the end of the field; a child in the slot is no longer drawn.
- An input without `name` now gets a generated id (`wpp-input-` and a unique suffix), not `wpp-input`: tests or labels that used that id must change. With a `name`, the id is the name, as before.

**Differences from the kit**

- **The clear (cross) icon is a native `<button>` that stays while it has focus**: Tab reaches it, Enter or Space clears the field and puts focus back in it. The kit's hid it as the field lost focus, so the keyboard could never use it.
- **The clear icon shows only on an editable field**: never while `readOnly` or `disabled`. The kit showed it on hover there too, and a click cleared a read-only field.
- **`value` follows a clear and `setValue()`**, so the element's `value` and `getValue()` agree; the kit kept the old `value`.
- **Every `ariaProps` key reaches the input** as its `aria-*` attribute; the kit read only some keys and dropped the rest.
- **The input's description is `ariaProps.describedby`'s element first**, then the length error and `helperText`; the kit dropped the app's `describedby`.
- **The search spinner is announced** (`type: 'search'` with `loading`): a polite live region reads `locales.loading`.
