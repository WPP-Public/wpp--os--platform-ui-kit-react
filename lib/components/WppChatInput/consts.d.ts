import type { ChatInputDefaultModel, ChatInputLocaleInterface, FileUploadConfig } from './types.js';
/** Every `size`, checked against `ChatInputSize` both ways - the story's options, the tests' loop. */
export declare const CHAT_INPUT_SIZES: readonly ["md", "sm"];
/**
 * The default texts, which the app's `locales` override key by key, the settings button's name
 * among them.
 */
export declare const CHAT_INPUT_LOCALES_DEFAULTS: ChatInputLocaleInterface;
/** What `fileUploadConfig` leaves unset. */
export declare const DEFAULT_FILE_UPLOAD_CONFIG: FileUploadConfig;
/** The input area's tallest, before it scrolls, and the text field's least height, in px. */
export declare const MAX_INPUT_AREA_HEIGHT = 240;
export declare const MIN_TEXTAREA_HEIGHT = 52;
/** How long Send and Stop take to fold away, in ms (the styles' `--action-transition-duration`). */
export declare const PRIMARY_ACTION_TRANSITION_MS = 200;
/** The actions menu's own entry, Upload, which opens the file picker. */
export declare const UPLOAD_ACTION_ID = "upload";
export declare const UPLOAD_ICON = "wpp-icon-attach";
/**
 * The settings button's action, as `WppBasicNode`'s settings
 * button names it: drawn with Figma's Tune icon, named by the gear.
 */
export declare const SETTINGS_ACTION_ID = "settings";
export declare const SETTINGS_ICON = "wpp-icon-gear";
/**
 * Between the model and its reasoning level in the selector (`Gemini 3.5 Flash・High`): U+30FB
 * KATAKANA MIDDLE DOT, Figma's own glyph, wide enough to need no spaces. Punctuation, not a text to
 * translate.
 */
export declare const MODEL_REASONING_SEPARATOR = "\u30FB";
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
/** How long the upload toast shows, in ms. */
export declare const TOAST_DURATION = 5000;
/** The model options always first in the selector, Auto and Premium; their logos are hosted brand images. */
export declare const defaultModelOptions: (locales: ChatInputLocaleInterface) => ChatInputDefaultModel[];
