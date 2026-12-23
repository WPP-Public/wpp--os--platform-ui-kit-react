# WppInputCounter: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputCounter` alone.

Kit and now: `WppCounter` / `wpp-counter` → `WppInputCounter` / `wpp-input-counter`

**To do**

- Rename `WppCounter` → `WppInputCounter` (and `HTMLWppCounterElement` → `HTMLWppInputCounterElement`, `WppCounterCustomEvent` → `WppInputCounterCustomEvent`, `JSX.WppCounter` / `Components.WppCounter` → `JSX.WppInputCounter` / `Components.WppInputCounter`, root class `.wpp-counter` → `.wpp-input-counter`).
- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md` (default `md`).
- Types: `CounterChangeEventDetail` → `InputCounterChangeEventDetail`, `CounterFormat` → `InputCounterFormat`, `CounterLabelConfig` → `InputCounterLabelConfig`, `CounterLocales` → `InputCounterLocales`.
- Remove prop `withButtons` (deprecated): the buttons always show; use `WppInput` for a field without them.

**Differences from the kit**

- **The counter is 196 px wide at both sizes** (label and message take its width), the input filling what the buttons leave; the kit's was 150 px (a 70 px input between 40 px buttons).
- **The arrow keys emit `wppChange`**, as the buttons and typing do; the kit stepped the value silently.
- **Home and End set `min` and `max`**, emitting `wppChange`; the kit moved the caret.
- **An error marks the input invalid**: with `helperTextType: 'error'` it has `aria-invalid="true"` (a warning does not; `ariaProps.invalid` still decides).
- **The label's whole text names the input** ("Quantity (Optional)") through `<label for>`, whatever `name` is; the kit named it by `labelConfig.text` alone. `ariaProps.labelledby` adds to that name, the label first; the kit ignored it.
- **A button disabled at `min` or `max` shows the `not-allowed` cursor** and takes no hover or pressed look.
