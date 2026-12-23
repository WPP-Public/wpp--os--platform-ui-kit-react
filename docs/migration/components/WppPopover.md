# WppPopover: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppPopover` alone.

Kit and now: `WppPopover` / `wpp-popover` (unchanged)

**To do**

- Code that read `trigger.ariaProps.expanded` / `haspopup` must read `aria-expanded` / `aria-haspopup` on the trigger's native control: the trigger's `ariaProps` is no longer written.

**Differences from the kit**

- **Every child of the default slot is shown**, in order; the kit moved only the first element without a `slot` into the popup, so other elements or bare text showed nowhere.
- **The trigger's popup state is on its native control**: with a component as the trigger (a `WppRegularButton`), `aria-expanded` and `aria-haspopup` are set on the `<button>` inside it; an `ariaProps.haspopup` the app gives is kept.
- **A text field trigger gets no popup state**: with a `WppInput`, a `<textarea>` or a `WppInlineEdit`'s field as the trigger, `aria-expanded` and `aria-haspopup` are not set (ARIA allows them on a textbox only as a combobox). Buttons, links and other controls are marked as before.
