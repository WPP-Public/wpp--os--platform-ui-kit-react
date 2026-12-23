# WppSpinner: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppSpinner` alone.

Kit and now: `WppSpinner` / `wpp-spinner` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg`.
- Tests that find a labelled spinner with `getByRole('status', { name })` must use `findByText(label)`: the label is now the status region's visually hidden text (added 100 ms after the region appears), not its `aria-label`.

**Differences from the kit**

- **The root keeps the kit's size classes**: `wpp-size-s`, `wpp-size-m`, `wpp-size-l`, whatever the new `size` names.
- **A spinner without `ariaProps.label` is `aria-hidden`**; with one, it is a polite `role="status"` region whose text is the label, which screen readers announce. The kit's region had only an `aria-label`, which several screen readers never announce.
