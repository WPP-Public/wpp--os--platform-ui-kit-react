/**
 * The runtime values of `wpp-input-rich-text` apps import — each released one checked against the release
 * (`test/release/`) — and the component's own constants.
 */
import type { TiptapRichtextLocales } from './types.js';
export declare const tiptapUploadTypes: readonly ["image", "video", "attachment"];
export declare const TIPTAP_UPLOAD_REQUEST_EVENT = "upload-request";
export declare const tiptapFormats: {
    readonly html: "html";
    readonly text: "text";
    readonly json: "json";
    readonly markdown: "markdown";
};
export declare const tiptapSources: {
    readonly api: "api";
    readonly user: "user";
    readonly silent: "silent";
};
/**
 * Debug levels for the richtext component. Controls verbosity of internal
 * console output. Set via the `debug` prop on `wpp-input-rich-text`.
 *
 * - `error` — only errors
 * - `warn`  — errors + warnings (default)
 * - `log`   — errors + warnings + general logs
 * - `info`  — everything (most verbose)
 */
export declare const debugLevels: {
    readonly error: "error";
    readonly warn: "warn";
    readonly log: "log";
    readonly info: "info";
};
export declare const formats: {
    html: string;
    text: string;
    json: string;
    markdown: string;
};
export declare const sources: {
    readonly api: "api";
    readonly user: "user";
    readonly silent: "silent";
};
export declare const inputRichTextUploadTypes: readonly ["image", "video", "attachment"];
export declare const INPUT_RICH_TEXT_UPLOAD_REQUEST_EVENT = "upload-request";
/** Every `helperTextType` - the story's options, the tests' loop. */
export declare const INPUT_RICH_TEXT_HELPER_TEXT_TYPES: readonly ["error", "warning"];
/** Every `debug` level, from the least to the most it logs. */
export declare const INPUT_RICH_TEXT_DEBUG_LEVELS: readonly ["error", "warn", "log", "info"];
/**
 * The default texts, which the app's `locales` override key by key - `toolbarActions` name by name.
 */
export declare const INPUT_RICH_TEXT_LOCALES_DEFAULTS: Required<TiptapRichtextLocales>;
