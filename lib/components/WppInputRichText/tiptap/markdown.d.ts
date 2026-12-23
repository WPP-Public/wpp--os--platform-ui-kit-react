import { Extension } from '@tiptap/core';
/**
 * The four fixes to `@tiptap/markdown`'s manager, run once it exists (after Markdown, priority
 * 100): paragraphs after a numbered list lose no text; blank lines survive; the output has no
 * trailing newlines; Markdown characters typed as text are escaped, so they read back as text - the
 * last only where `@tiptap/markdown` does not already escape them.
 */
export declare const TiptapMarkdownFix: Extension<any, any>;
/** Markdown typed in the editor: `---` a rule, mid-word formatting, `[label](url)` a link. */
export declare const TiptapMarkdownShortcuts: Extension<any, any>;
/**
 * Plain text that looks like Markdown, pasted, is inserted as the formatting it describes: always
 * for syntax only Markdown has (the system often wraps a pasted URL in a link in the clipboard's
 * HTML, which would lose `[label](url)`), and for syntax prose could hold only when the clipboard's
 * HTML has no formatting of its own.
 */
export declare const TiptapMarkdownPaste: Extension<any, any>;
