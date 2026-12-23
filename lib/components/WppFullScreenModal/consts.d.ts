/**
 * The runtime values of `wpp-full-screen-modal` apps import — each released one checked against the release
 * (`test/release/`) — and the component's own constants.
 */
import type { FullScreenModalLocalesType } from './types.js';
export declare enum FullScreenModalCloseReason {
    outsideClick = "outsideClick",
    cancelClick = "cancelClick",
    escapePress = "escapePress"
}
/** The default texts, which the app's `locales` override key by key. */
export declare const FULL_SCREEN_MODAL_LOCALES_DEFAULTS: FullScreenModalLocalesType;
