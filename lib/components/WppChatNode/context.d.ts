/**
 * What a chat node shares with the `WppChatAlert` it renders for its error (`component-conventions`,
 * *Related components*): internal, so no public prop is added to the alert for it.
 */
export interface WppChatNodeAlertContextValue {
    /**
     * The message clamped to two lines, cut with an ellipsis; a cut message shows whole in a tooltip and is
     * a Tab stop, as `WppBasicNode`'s error message.
     */
    isCompact: boolean;
}
/** `undefined` outside a chat node's error alert. */
export declare const WppChatNodeAlertContext: import("react").Context<WppChatNodeAlertContextValue | undefined>;
