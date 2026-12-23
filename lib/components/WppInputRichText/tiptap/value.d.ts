import type { Editor } from '@tiptap/core';
import type { Formats, InputRichTextValue } from '../types.js';
/**
 * How the rich-text editor and view read and write their `value` in each `format`. The HTML written is
 * byte-identical to what earlier versions of this library saved (Quill's form: `ql-*` classes, `<li>`
 * without a `<p>`), so a value moves between versions unchanged: apps store these values and rely on a
 * saved value reading back, and writing back, exactly as it was.
 */
/**
 * A Quill-era empty line, `<p><br></p>`, as an empty paragraph: ProseMirror would read the break as
 * a line of its own, drawing the line twice as tall. Empty list items stay as they are.
 */
export declare const normalizeEmptyParagraphs: (html: string) => string;
/**
 * Tiptap's list HTML as Quill wrote it: `<li><p>text</p></li>` as `<li>text</li>` (an
 * empty one as `<li><br></li>`), a task item's `<div><p>text</p></div>` as `<div>text</div>` (inside
 * `<li>` only), and no empty paragraph after a list at the end of the value.
 */
export declare const normalizeListHtml: (html: string) => string;
/**
 * Shows `value`, read as `format`, without telling the editor's listeners (no `wppChange`): HTML
 * keeping its white space, Markdown parsed (an empty one clears, as `setContent('')` - Markdown's
 * empty document would be refused), text as one paragraph, JSON as Tiptap's document (text when it
 * does not parse).
 */
export declare function writeValue(editor: Editor, value: InputRichTextValue | undefined, format: Formats, { undoable }?: {
    undoable?: boolean | undefined;
}): void;
/**
 * The text of each top-level block on its own line (`doc.textContent` runs them together): the
 * editor's `plainText` in Markdown.
 */
export declare function extractPlainText(editor: Editor): string;
/**
 * The content as `format` stores it: `''` when it is empty, whatever the format - for the view, when
 * it has no text (Tiptap's `isEmpty`); for the editor (`editor`), only a single empty paragraph.
 */
export declare function readValue(editor: Editor, format: Formats, { editing }?: {
    editing?: boolean | undefined;
}): string;
/**
 * Whether a new `value` prop differs from what the editor shows: the same string in a known format is no change, so the editor keeps its selection
 * when an app passes back the value it was just given.
 */
export declare function differsFromShown(editor: Editor, value: InputRichTextValue | undefined, format: Formats, { editing }?: {
    editing?: boolean | undefined;
}): boolean;
