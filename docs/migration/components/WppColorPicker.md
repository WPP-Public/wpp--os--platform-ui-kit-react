# WppColorPicker: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppColorPicker` alone.

Kit and now: `WppColorPicker` / `wpp-color-picker` (unchanged)

**To do**

- `themeColors` takes a Theme 2.0 object (`Theme`, [§3 Theme 2.0](../README.md#theme-20)); a 1.0 theme's colours are not read, and the page's tokens are used instead.
- Only if the app deep-imported the kit's `utils` module: `DEFAULT_THEME_SECTIONS` and `THEME_VARIABLES` are removed.

**Differences from the kit**

- **The theme palettes are Theme 2.0's semantic tokens**: Foreground, Background, Border, Dataviz categorical and Dataviz sequential (the kit's: Brand Primary, Grey, Categorical, Sequential, System), read from `themeColors.content.light.color` or the page's `--wpp-*` variables. Each swatch is named after its token: its accessible name is `locales.colorLabel(hexValue, opacity, name)`, which now gets the token (`foreground/primary`) as a third argument and puts it first.
- **The dropdown takes focus however it opens**: focus moves to its first control and returns to the field as it closes. The kit moved focus only when the keyboard opened it.
- **The custom picker's saturation area and hue and opacity bars are sliders** (`role="slider"`): arrow keys, Page Up, Page Down, Home and End move them, and mouse, pen or touch drag them. The kit's areas were canvases only a mouse dragged.
- **A saved colour is a `button`**: the kit's was a focusable `div` with an `aria-label` and no role.
- **`wppBlur` fires when focus leaves the field and its dropdown**: the kit's fired as its dropdown closed, whether focus had left or not.
- **Enter applies a typed value** in the hex, red, green, blue and opacity inputs, focus staying in the input; the kit applied it only on blur.
- **Escape with the format list open closes only the list**; the next Escape closes the dropdown. The kit's one Escape closed both.
