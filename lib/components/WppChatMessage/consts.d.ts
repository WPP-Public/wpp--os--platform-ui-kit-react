import type { ChatMessageAction, ChatMessageLocales } from './types.js';
/**
 * The default texts, which the app's `locales` override key by key.
 */
export declare const CHAT_MESSAGE_LOCALES_DEFAULTS: Required<ChatMessageLocales>;
/** How long the copy confirmation (a tick and "Copied") shows before Copy comes back, in ms. */
export declare const COPIED_CONFIRMATION_TIMEOUT = 3000;
/**
 * The footer's actions when the app passes no `actionButtonsConfig`: Quote, Copy and Pin (a toggle).
 * The app's configs merge onto these by `id`.
 */
export declare const defaultMessageActions: (locales: ChatMessageLocales) => ChatMessageAction[];
/**
 * The ARIA role on the root. `role` is the message's (`user` or `assistant`), which is no ARIA role,
 * so the root carries this one and the message's role drives the layout.
 */
export declare const HOST_ARIA_ROLE = "group";
