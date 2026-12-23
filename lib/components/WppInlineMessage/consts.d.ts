import type { InlineMessageLocalesType } from './types.js';
/** Every `size`, checked against its type both ways - the story's options, the tests' loop. */
export declare const INLINE_MESSAGE_SIZES: readonly ["sm", "md", "lg"];
/** Every `type`, checked against its type both ways. */
export declare const INLINE_MESSAGE_TYPES: readonly ["error", "information", "success", "warning"];
/** The default texts, which the app's `locales` override key by key. */
export declare const INLINE_MESSAGE_LOCALES_DEFAULTS: InlineMessageLocalesType;
/** How long (ms) a resize must settle before the message is measured again. */
export declare const TRUNCATION_CHECK_DELAY = 50;
