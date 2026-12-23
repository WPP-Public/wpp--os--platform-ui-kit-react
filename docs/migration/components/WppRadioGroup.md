# WppRadioGroup: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppRadioGroup` alone.

Kit and now: `WppRadioGroup` / `wpp-radio-group` (unchanged)

**To do**

- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- Tests or CSS using the ids `label-id` / `description-id` must use the generated ids, or pass `ariaProps.labelledby` / `describedby`.

**Differences from the kit**

- **`wppFocus` fires when focus moves into the group and `wppBlur` when it leaves**, each with the browser's `focus` / `blur` event, and neither as focus moves between its radios. The kit's fired only for focus on the host itself, which a radio's focus never reached.
- **The label is plain text, not an `h3`**; it still names the group through `aria-labelledby`.
- **Label and helper-text ids are generated** where `ariaProps` gives none, key by key, so each group is unique on the page; the kit's defaults were `label-id` and `description-id`. Every other `ariaProps` key goes on the group.
- **The arrow keys move the selection only from a radio**: an arrow pressed on an info icon (the group label's or a radio's) does nothing; the kit's selected another option and moved focus.
- **The group is `aria-invalid`** while `helperTextType="error"` with a `helperText`; the kit never marked it invalid.
