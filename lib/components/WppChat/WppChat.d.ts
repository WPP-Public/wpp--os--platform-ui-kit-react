import type { WppChatProps } from './types.js';
/**
 * WppChat - a chat: its messages, from `messages` or composed in the default slot, above
 * the chat input. It scrolls to the newest message when `messages` changes, and streams a response
 * into the last one through its ref (`appendChunk`, `completeStream`, `setStatus`).
 *
 * Figma: Chat (105790:1123) - the messages fill the space above the Chat Input, which sits at the
 * bottom; no border or padding of its own, as Figma draws none.
 */
export declare const WppChat: import("react").ForwardRefExoticComponent<WppChatProps & import("react").RefAttributes<HTMLWppChatElement>>;
