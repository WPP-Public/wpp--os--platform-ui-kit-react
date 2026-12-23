export declare enum ModalCloseReason {
    outsideClick = "outsideClick",
    cancelClick = "cancelClick",
    escapePress = "escapePress"
}
/** Every `size`, checked against the type both ways - the story's options, the tests' loop. */
export declare const MODAL_SIZES: readonly ["sm", "md"];
/**
 * The room the dialog leaves above and below it, 60 px each:
 * a dialog that tall has reached its `max-height`, so its body scrolls and the dividers show.
 */
export declare const TOP_AND_BOTTOM_OFFSET = 120;
