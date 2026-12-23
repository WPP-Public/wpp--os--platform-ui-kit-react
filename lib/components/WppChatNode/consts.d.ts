import type { ChatNodeDefaultModel, ChatNodeLocales, ChatNodeMessageAction } from './types.js';
/** Every `size`, checked against `WppChatNodeSize` both ways - the story's options, the tests' loop. */
export declare const CHAT_NODE_SIZES: readonly ["md", "sm"];
/**
 * The default texts, which the app's `locales` override key by key: among them the response's start
 * and end announced, a speaker label read before each message, the token count's accessible name as a
 * template, `{label}` replaced by `tokenCountLabel` and `{count}` by the message's `tokenCount` (it
 * reads "Token usage 30,000"), the error's texts, as `WppBasicNode` has them: what is read before the
 * message (`{nodeTitle}` replaced with the title) and its close button's name, and the settings
 * button's name.
 */
export declare const CHAT_NODE_LOCALES_DEFAULTS: Required<ChatNodeLocales>;
/** The model options always first in the selector, Auto and Premium; their logos are hosted brand images. */
export declare const defaultModelOptions: (locales: ChatNodeLocales) => ChatNodeDefaultModel[];
/**
 * The levels a model takes until the user picks one: reasoning Auto, else Medium; verbosity Medium -
 * the first of these ids the model offers, else none.
 */
export declare const DEFAULT_REASONING_IDS: string[];
export declare const DEFAULT_VERBOSITY_IDS: string[];
/**
 * A level submenu sits flush with the bottom of the model menu: slid along by the gap between its row
 * and the menu's bottom (8 px when there is nothing to measure), 9 px from the menu.
 */
export declare const MODEL_OPTIONS_SUBMENU_FALLBACK_SKIDDING = 8;
export declare const MODEL_OPTIONS_SUBMENU_DISTANCE = 9;
/**
 * The actions under an assistant message when the app passes no `messageActions`: Copy and Pin, no
 * Quote - the node's one-row chat bar has nowhere to show a quote.
 */
export declare const defaultMessageActions: (locales: ChatNodeLocales) => ChatNodeMessageAction[];
/** How long Copy shows its checkmark and "Copied" before it reverts, in ms. */
export declare const COPIED_CONFIRMATION_TIMEOUT = 3000;
/** The icon beside a message's token count when the message names none. */
export declare const DEFAULT_TOKEN_COUNT_ICON = "wpp-icon-premium";
/** How long a sent message waits for a response before Stop and the processing border give up, in ms. */
export declare const RESPONSE_WAIT_TIMEOUT_MS = 30000;
/**
 * How near the bottom of the body, in px, the reader must be for new or streamed content to scroll it
 * down: further up, they are reading earlier messages and the body stays put, so reading is not interrupted.
 */
export declare const AUTO_SCROLL_THRESHOLD = 32;
