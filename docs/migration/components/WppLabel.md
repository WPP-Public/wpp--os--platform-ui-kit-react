# WppLabel: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppLabel` alone.

Kit and now: `WppLabel` / `wpp-label` (unchanged)

**To do**

- `typography` values: `s-strong` → `body-sm-strong`, `s-body` → `body-sm-base` (type `LabelTypographyType`; default `body-sm-strong`).
- Tests that find a field by its exact label text must include what is shown: "Label (Optional)" for an optional field, plus "Show info" when it has an info icon.

**Differences from the kit**

- **A field is named by the label's whole visible content**: "Label (Optional)", plus the info icon's "Show info" when it has one. The kit's label set `aria-label` to `config.text` alone; now the `<label>` carries no `aria-label`. This applies to every field with a `labelConfig` (`WppInput`, `WppInputTextArea` …); `WppCheckbox` and `WppToggle` still name themselves with `config.text`.

**Props kept that do nothing**: `description` (the tooltip shows `config.description`).
