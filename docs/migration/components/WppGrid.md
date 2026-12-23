# WppGrid: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppGrid` alone.

Kit and now: `WppGrid` / `wpp-grid` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **The `--wpp-grid-*` settings are still read, as in the kit**: an exception to §3's rule that per-component variables are not, so keep the app's. `--wpp-grid-total-columns` (24), `--wpp-grid-width` (95%), `--wpp-grid-max-width` (1812 px), `--wpp-grid-row-spacing` and `--wpp-grid-column-spacing` (0), `--wpp-grid-min-spacing` (8 px), `--wpp-grid-max-spacing` (1%) and `--wpp-grid-column` work set on the page, an ancestor or the grid (defaults in brackets); a container's `rowSpacing` and `columnSpacing` set the two spacing settings on it.
