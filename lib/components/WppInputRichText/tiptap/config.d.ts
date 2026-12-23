import type { AnyExtension } from '@tiptap/core';
/**
 * The Tiptap set-up of the rich-text editor and view: the formats the `formats` prop allows (Quill's
 * names translated), each with what it needs, and this library's own extensions.
 */
/** Every format, when `formats` names none. */
export declare const TIPTAP_DEFAULT_FORMATS: string[];
/** Quill's name for a format, as Tiptap's (`header` → `heading`); any other name unchanged. */
export declare const translateLegacyFormat: (format: string) => string;
/** The formats `formats` allows: each as given and translated, with what it needs; every one when it names none. */
export declare function resolveAllowedFormats(formats?: readonly string[]): Set<string>;
/** The toolbar's groups, by the names `modules` gives them. */
export declare const TIPTAP_DEFAULT_TOOLBAR_ALIASES: Record<string, string[]>;
export interface TiptapExtensionsConfig {
    /** The `formats` prop. */
    formats?: readonly string[];
    /**
     * The placeholder, read each time the editor draws an empty paragraph - so a new `placeholder`
     * prop shows at once. None (the view): no placeholder.
     */
    placeholder?: () => string;
    /** Whether to count characters (the editor's `characterLimit`): counted, never limited. */
    countCharacters?: boolean;
    /** A task item's checkbox's accessible name, from the editor's locales. */
    taskCheckboxLabel?: (text: string, checked: boolean) => string;
}
/** The extensions of an editor or view, from its props. */
export declare function buildTiptapExtensions({ formats, placeholder, countCharacters, taskCheckboxLabel }: TiptapExtensionsConfig): AnyExtension[];
