# WppSelect: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppSelect` alone.

Kit and now: `WppSelect` / `wpp-select` (unchanged)

**To do**

- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageInTooltip` → `helperTextInTooltip`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md` (type `SelectSize`).

**Differences from the kit**

- **A visible label names the field first**: `labelConfig` (with an `ariaProps.labelledby` added to it), else `ariaProps.label`, else the placeholder (not for the combined select), else `locales.selectAriaLabel`. The kit's put `ariaProps.label` before the label.
- **A text select (`isTextSelect`) is a `button` named by the text it shows**, else `locales.selectAriaLabel`. The kit's was a `combobox` named by `ariaProps.label`, else the label, else that text, prefixed with `locales.showFullSelectedText` while cut short; `locales.showFullSelectedText` is accepted but not used.
- **Typed letters move in the open list** (letters typed within 500 ms form a word), except in its search field, where they edit the text. The kit's list did not take letters.
- **The open list's Tab stop follows the keyboard**: the item last reached, else the chosen option, else the first (Select all holds it until an option is reached). The kit's single select kept it on the chosen option, else the first, and a multiple select's options were never a Tab stop.
