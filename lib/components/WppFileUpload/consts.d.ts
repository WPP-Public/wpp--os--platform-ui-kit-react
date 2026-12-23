/**
 * The runtime values of `wpp-file-upload` apps import — each released one checked against the release
 * (`test/release/`) — and the component's own constants.
 */
import type { ResolvedFileUploadLocales } from './types.js';
export declare enum ScrollState {
    scroll = "scroll"
}
/** The default texts, `locales` over them. */
export declare const FILE_UPLOAD_LOCALES_DEFAULTS: ResolvedFileUploadLocales;
/** The type an extension implies, keyed without its dot. */
export declare const EXTENSION_TO_TYPE: Record<string, string>;
