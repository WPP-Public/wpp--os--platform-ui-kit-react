# WppCheckboxGroup: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppCheckboxGroup` alone.

Kit and now: `WppCheckboxGroup` / `wpp-checkbox-group` (unchanged)

**To do**

- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- Tests or CSS that use the ids `label-id` / `description-id` must use the generated ids, or pass their own through `ariaProps.labelledby` / `ariaProps.describedby`.

**Differences from the kit**

- **`wppFocus` / `wppBlur` fire as focus enters and leaves the group**, each with the browser's `focus` / `blur` event, not as focus moves between its checkboxes. The kit's fired only for focus on its host, which a checkbox's focus never reached.
- **The label is plain text, not a `legend`**; it still names the group through `aria-labelledby`.
- **Label and message ids are generated** (unique per group) where `ariaProps` gives none; the element's `ariaProps` still shows the kit's defaults `label-id` / `description-id`. Every other `ariaProps` key now reaches the group; the kit read only `label`.
