# WppSelectAutocomplete: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppSelectAutocomplete` alone.

Kit and now: `WppAutocomplete` / `wpp-autocomplete` → `WppSelectAutocomplete` / `wpp-select-autocomplete`

**To do**

- Rename `WppAutocomplete` → `WppSelectAutocomplete` (and `HTMLWppAutocompleteElement` → `HTMLWppSelectAutocompleteElement`, `WppAutocompleteCustomEvent` → `WppSelectAutocompleteCustomEvent`, `JSX.WppAutocomplete` / `Components.WppAutocomplete`, root class `.wpp-autocomplete` → `.wpp-select-autocomplete`).
- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md`.
- Types: `AutocompleteChangeEventDetail` → `SelectAutocompleteChangeEventDetail`, `AutocompleteChangeReason` → `SelectAutocompleteChangeReason`, `AutocompleteLocales` → `SelectAutocompleteLocales`, `AutocompleteOption` → `SelectAutocompleteOption`, `AutocompleteTypes` → `SelectAutocompleteTypes`.
- Tests that read the kit's live-region text for the active option (`"label, 1 of 4"`) must check `aria-activedescendant` on the input instead.

**Differences from the kit**

- **The input's id is generated and unique on the page**, and the label points at it; the kit's was `id={name}`, so two autocompletes with one `name` shared it.
- **The option the arrow keys reach opens its cut label's tooltip**, as a focused item's would; the kit's opened on hover only.
- **The chosen values are read once, without the count**: the "+ N" after them is `aria-hidden`; the kit's was read too (as "+ 0" with none left over).
- **No "Clear input" button**: the kit's inner input exposed an empty `role="button"` named "Erase input text" that did nothing (as [`WppInput`](./WppInput.md)).
- **An avatar in an option's `slots` takes no focus and has no role**: the option is the control. The kit's avatar was a button nested in the option.
- **The create action is a `WppActionButton`**: with `showCreateNewElement`, the "Create" row is a primary action button, as wide as its text, under a divider, and still fires `wppCreateNewOption`; the kit's was a full-width `wpp-list-item`.
- **The loading row is not a `wpp-list-item`**: it is a disabled `option` holding the spinner and the loading text; the kit's was a `wpp-list-item` with the spinner in its left slot.
