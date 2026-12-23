# WppProgressIndicator: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppProgressIndicator` alone.

Kit and now: `WppProgressIndicator` / `wpp-progress-indicator` (unchanged)

**To do**

- Remove prop `label`: the text under the indicator is no longer drawn and no longer names it; name it with `ariaProps.label`, or `ariaProps.labelledby` pointing at the app's own visible text.

**Differences from the kit**

- **The ring's `<svg>` is `aria-hidden`**, so assistive technology meets the `progressbar` alone; the kit exposed an unnamed `img` inside it.
