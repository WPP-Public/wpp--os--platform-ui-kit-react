import type { ChatQuoteLocales } from './types.js';
/** Every `type`, checked against `ChatQuoteType` both ways - the story's options, the tests' loop. */
export declare const CHAT_QUOTE_TYPES: readonly ["file", "text"];
/** Every `lines`, checked against `ChatQuoteLines` both ways. */
export declare const CHAT_QUOTE_LINES: readonly [1, 2];
/** The default texts, which the app's `locales` override key by key. */
export declare const CHAT_QUOTE_LOCALES_DEFAULTS: ChatQuoteLocales;
