import type { WppChatMessageProps } from './types.js';
/**
 * WppChatMessage - one message in a chat: the user's request, in a white bubble, or the
 * assistant's response, its Markdown drawn as text, lists, tables, code and images, then a footer of
 * Quote, Copy and Pin and its token count. A response can stream in (`appendChunk`, then
 * `completeStream`), drawn block by block as each completes.
 *
 * Figma: Chat Response (98658:29108) and Chat Request (98658:30371).
 *
 * `role` is the message's (`user` or `assistant`), not an ARIA role: the root carries `group`, and
 * the element's `role` reads it back.
 *
 * API: `./types.ts`
 */
export declare const WppChatMessage: import("react").ForwardRefExoticComponent<WppChatMessageProps & import("react").RefAttributes<HTMLWppChatMessageElement>>;
