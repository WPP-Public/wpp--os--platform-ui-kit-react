# WppCanvasModal: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppCanvasModal` alone.

Kit and now: `WppSidePanel` / `wpp-side-panel` → `WppCanvasModal` / `wpp-canvas-modal`

**To do**

- Rename `WppSidePanel` → `WppCanvasModal` (and `HTMLWppSidePanelElement` → `HTMLWppCanvasModalElement`, `WppSidePanelCustomEvent` → `WppCanvasModalCustomEvent`, `JSX.WppSidePanel` / `Components.WppSidePanel`, root class `.wpp-side-panel` → `.wpp-canvas-modal`).
- Event `wppSidePanelClose` → `wppCanvasModalClose` (prop `onWppSidePanelClose` → `onWppCanvasModalClose`).
- Event `wppSidePanelCloseComplete` → `wppCanvasModalCloseComplete` (prop `onWppSidePanelCloseComplete` → `onWppCanvasModalCloseComplete`).
- Event `wppSidePanelCloseStart` → `wppCanvasModalCloseStart` (prop `onWppSidePanelCloseStart` → `onWppCanvasModalCloseStart`).
- Event `wppSidePanelOpenComplete` → `wppCanvasModalOpenComplete` (prop `onWppSidePanelOpenComplete` → `onWppCanvasModalOpenComplete`).
- Event `wppSidePanelOpenStart` → `wppCanvasModalOpenStart` (prop `onWppSidePanelOpenStart` → `onWppCanvasModalOpenStart`).
- Event `wppSidePanelResize` → `wppCanvasModalResize` (prop `onWppSidePanelResize` → `onWppCanvasModalResize`).
- Types: `SidePanelActionsConfig` → `CanvasModalActionsConfig`, `SidePanelAriaProps` → `CanvasModalAriaProps`, `SidePanelCloseDetails` → `CanvasModalCloseDetails`, `SidePanelCloseReason` → `CanvasModalCloseReason`, `SidePanelLocalesType` → `CanvasModalLocalesType`, `SidePanelResizeDetails` → `CanvasModalResizeDetails`.
- Test id `wpp-side-panel-resize-handle` → `wpp-canvas-modal-resize-handle`; class `wpp-side-panel-wrapper` → `wpp-canvas-modal-wrapper`.
- Only if the app deep-imported the kit's `consts` module: `SIDE_PANEL_KEYBOARD_STEP` → `CANVAS_MODAL_KEYBOARD_STEP`, `SIDE_PANEL_MAX_WIDTH` → `CANVAS_MODAL_MAX_WIDTH`, `SIDE_PANEL_MIN_WIDTH` → `CANVAS_MODAL_MIN_WIDTH`, `SidePanelCloseReason` → `CanvasModalCloseReason`.

**Differences from the kit**

- **`ariaProps` merge over the default `role: 'complementary'`**: `{ label }` alone now names a complementary landmark; pass `role: undefined` to remove the role. The kit's `ariaProps` replaced the whole default, so a label alone left an unnamed `div` with no role.
- **One Escape closes one layer**: an Escape that closes a tooltip or dropdown inside the panel does not also emit `wppCanvasModalClose`, and an Escape the panel reports is marked handled (`preventDefault()`), so a dialog around the panel does not act on it too. The kit emitted on every Escape inside the panel and left it unhandled.
- **A panel mounted open does not take focus**: focus moves into the panel only when it opens (`open` going from `false`, `openPanel()`). The kit's also took focus when mounted open.
- **Closing gives focus back even to a panel that did not open with it** (mounted open, or left and re-entered by the user): with focus inside, closing returns it to where it came into the panel from. The kit's had nothing to return to in these cases, and focus fell to the page.
- **A title cut by the header is a Tab stop**, between the resize handle and the close button, and focusing it opens its tooltip with the whole title. The kit's title was never focusable.
- **The resize handle has `aria-controls`**, pointing at the panel by a generated unique id. The kit's handle had none.
