# WppDataVizLegend: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppDataVizLegend` alone.

Kit and now: `WppLegend` / `wpp-legend` → `WppDataVizLegend` / `wpp-data-viz-legend`

**To do**

- Rename `WppLegend` → `WppDataVizLegend` (and `HTMLWppLegendElement` → `HTMLWppDataVizLegendElement`, `JSX.WppLegend` / `Components.WppLegend` → `JSX.WppDataVizLegend` / `Components.WppDataVizLegend`, root class `.wpp-legend` → `.wpp-data-viz-legend`).

**Differences from the kit**

- **The colour dot is hidden from screen readers** (`aria-hidden`): only the label is read. The kit exposed the dot as an unnamed image.
