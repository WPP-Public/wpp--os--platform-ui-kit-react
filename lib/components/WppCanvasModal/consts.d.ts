/**
 * The runtime values of `wpp-canvas-modal` apps import — each released one checked against the release
 * (`test/release/`) — and the component's own constants.
 */
import type { CanvasModalLocalesType } from './types.js';
export declare enum CanvasModalCloseReason {
    crossClick = "crossClick",
    escapePress = "escapePress"
}
/** The default accessible names, under the app's `locales`. */
export declare const LOCALES_DEFAULTS: CanvasModalLocalesType;
/** The panel's width range, in px: Figma's CanvasModal (min 280, max 440). */
export declare const CANVAS_MODAL_MIN_WIDTH = 280;
export declare const CANVAS_MODAL_MAX_WIDTH = 440;
/** The width each arrow key press adds to or removes from the panel, in px. */
export declare const CANVAS_MODAL_KEYBOARD_STEP = 10;
