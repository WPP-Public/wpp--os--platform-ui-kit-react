import type { InlineEditLocales } from './types.js';
export declare enum InlineEditModeEnum {
    READ = "read",
    EDIT = "edit"
}
/** Every `mode`, checked against the type both ways - the story's options, the tests' loop. */
export declare const INLINE_EDIT_MODES: readonly ["read", "edit"];
/** The default texts and button names, which `locales` overrides. */
export declare const INLINE_EDIT_LOCALES_DEFAULTS: Required<InlineEditLocales>;
