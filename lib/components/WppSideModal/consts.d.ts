import type { SideModalLocalesType } from './types.js';
export declare enum SideModalCloseReason {
    outsideClick = "outsideClick",
    cancelClick = "cancelClick",
    escapePress = "escapePress",
    crossClick = "crossClick"
}
/** Every `size`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const SIDE_MODAL_SIZES: readonly ["sm", "md", "lg", "xl", "2xl"];
/** The default texts, under `locales`. */
export declare const LOCALES_DEFAULTS: SideModalLocalesType;
