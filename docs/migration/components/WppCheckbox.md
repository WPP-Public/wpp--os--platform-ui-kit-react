# WppCheckbox: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppCheckbox` alone.

Kit and now: `WppCheckbox` / `wpp-checkbox` (unchanged)

**To do**

- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.

**Differences from the kit**

- **Invalid only while an error shows**: `aria-invalid` needs `helperTextType="error"` and a `helperText`; the kit set it on `helperTextType="error"` alone, with nothing shown.
- **Holding Space or Enter toggles once**: key repeats are ignored; the kit toggled on every repeat.
- **`ariaProps.labelledby` and `ariaProps.describedby` add to the checkbox's own name and description**: the label text leads the name and the message leads the description, the app's elements after them. The kit ignored both.
