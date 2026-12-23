# WppMediaViewer: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppMediaViewer` alone.

Kit and now: `WppMediaViewer` / `wpp-media-viewer` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **The error state keeps every toolbar**: upload, zoom and fullscreen, the view's controls disabled as on the empty view. The kit's error state kept only upload.
- **A file dragged over the viewer hides the toolbars** until it is dropped or leaves; only the drop outline shows. The kit's toolbars stayed.
