# WppInputSearch: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputSearch` alone.

Kit and now: `WppSearch` / `wpp-search` → `WppInputSearch` / `wpp-input-search`

**To do**

- Rename `WppSearch` → `WppInputSearch` (and `HTMLWppSearchElement` → `HTMLWppInputSearchElement`, `WppSearchCustomEvent` → `WppInputSearchCustomEvent`, `JSX.WppSearch` / `Components.WppSearch`, root class `.wpp-search` → `.wpp-input-search`).
- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md`.
- Types: `SearchChangeEventDetail` → `InputSearchChangeEventDetail`, `SearchChangeReason` → `InputSearchChangeReason`, `SearchDefaultOption` → `InputSearchDefaultOption`, `SearchGetOptionIdHandler` → `InputSearchGetOptionIdHandler`, `SearchGetOptionLabelHandler` → `InputSearchGetOptionLabelHandler`, `SearchLabelConfig` → `InputSearchLabelConfig`, `SearchLocales` → `InputSearchLocales`, `SearchOption` → `InputSearchOption`, `SearchOptionId` → `InputSearchOptionId`, `SearchOptionList` → `InputSearchOptionList`.
- Tests that read the kit's live-region text (`"<label>, 1 of 4"`) must check `aria-activedescendant` on the input instead.

**Differences from the kit**

- **The label is tied to the input by a generated id**, so clicking the label focuses the field with or without a `name`; `name` is only the input's `name`. The kit tied them by `id={name}`.
- **The chosen value describes the input**: its `aria-describedby` points at the chosen option's label as well as the helper text.
- **The highlighted option is the input's `aria-activedescendant`**; the kit announced it through a live region as `"<label>, 1 of 4"`. The live region now announces only `locales.nothingFound`; the infinite loader is a `role="status"` reading `locales.loading`.
- **The dropdown opens only when it has something to show** (a query, or `openDropdownOnClick`), so `aria-expanded="true"` always has a listbox. The kit's opened empty on focus with a value (and with `showOptions={false}`), and its arrow keys and Enter reached hidden options; now they move only through the options shown.
- **Unchoosing an option keeps focus in the input.** Choosing by click still collapses the field and blurs it; choosing by Enter, or by a screen reader's activation (a click with `detail` 0), moves focus to the clear control.
- **`wppFocus` and `wppBlur` always pair**, also when focus enters or leaves on the clear control; focus coming back within 250 ms keeps the typed query.
- **`wppSearchValueChange` fires once per change of the trimmed query**, an emptied query included (with `simpleSearch` too). The kit's fired again for an added or removed space.
- **A rejected `loadMore` promise is caught** (no unhandled rejection); the next scroll asks again.
- **A new `dropdownConfig` cannot override what the search needs** of its popup (manual open/close, no `tooltip` role, flip to the top); the kit's `setProps` could.
- **While `loading`, a spinner replaces the search icon in the field**; the dropdown still shows its loading row.
- **The clear control is visible only while the field is hovered or focused, and never while disabled** (it stays in the DOM, `display: none`); the kit's showed whenever there was a value. Focusing the field shows it, so Tab still reaches it.
- **The highlighted option shows its truncated label's tooltip**, as hover does (see [`WppListItem`](./WppListItem.md)).
- **`locales.dropdownHeader` names the listbox** (`aria-labelledby`) and the header row is `aria-hidden`; without it the listbox keeps `aria-label={locales.optionsListLabel}`.
