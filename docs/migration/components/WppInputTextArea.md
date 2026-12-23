# WppInputTextArea: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputTextArea` alone.

Kit and now: `WppTextareaInput` / `wpp-textarea-input` → `WppInputTextArea` / `wpp-input-text-area`

**To do**

- Rename `WppTextareaInput` → `WppInputTextArea` (and `HTMLWppTextareaInputElement` → `HTMLWppInputTextAreaElement`, `WppTextareaInputCustomEvent` → `WppInputTextAreaCustomEvent`, `JSX.WppTextareaInput` / `Components.WppTextareaInput`, root class `.wpp-textarea-input` → `.wpp-input-text-area`).
- Prop `charactersLimit` → `characterLimit`.
- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md`.
- Types: `TextareaInputChangeEventDetail` → `InputTextAreaChangeEventDetail`, `TextareaInputLocales` → `InputTextAreaLocales`, `TextareaInputValue` → `InputTextAreaValue`, `TextareaLabelConfig` → `InputTextAreaLabelConfig`.
- Tests that used the fixed ids `textarea-input` / `label` / `helperText` / `counter` must use the new ones (below).

**Differences from the kit**

- **Ids**: without a `name`, the textarea's id is generated (`wpp-input-text-area-` and a unique suffix); with a `name` it is the name, as in the kit. The label, helper text and counter ids derive from it (`<id>-label`, `<id>-message`, `<id>-counter`); `labelConfig.labelId` still sets the label's.
- **The counter is announced only when it crosses a boundary** (entering the `warningThreshold` range, passing `characterLimit` with by how much, coming back within it), using the `locales` texts. The kit's whole message area was a live region, read after every keystroke. The helper text is still announced when it appears or changes.
- **`setFocus()` shows the focus ring when called after a key press**; after a pointer it shows none, and `setFocus(true)` always shows it. The kit's `setFocus()` never showed it.
- **With `rows`, the field is 2 px shorter** (78 px for 3 rows; the kit's 80), and the helper text moves up with it.

**Props kept that do nothing**: `size` (`sm` and `md` draw the same field).
