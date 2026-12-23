import type { ChatAlertLocales } from './types.js';
/** Every `type`, checked against `ChatAlertType` both ways - the story's options, the tests' loop. */
export declare const CHAT_ALERT_TYPES: readonly ["error", "warning", "info", "success"];
/** How long a resize settles before a compact message is measured again, in ms (`WppInlineMessage`'s). */
export declare const TRUNCATION_CHECK_DELAY = 50;
/** The default texts, which the app's `locales` override key by key. */
export declare const CHAT_ALERT_LOCALES_DEFAULTS: ChatAlertLocales;
