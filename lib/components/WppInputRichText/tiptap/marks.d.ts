import { Extension, Mark, Node } from '@tiptap/core';
/**
 * The editor's own Tiptap marks and nodes: each reads and writes the HTML in Quill's form (`ql-size-*`,
 * `ql-float-*`, `a.ql-attachment`, `ql-indent-*`), byte-identical to what earlier versions of this
 * library saved, so a stored value shows the same and is written back unchanged - apps rely on it.
 */
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        video: {
            setVideo: (options: {
                src: string;
                controls?: boolean;
                width?: string | number;
                height?: string | number;
            }) => ReturnType;
        };
        attachment: {
            setAttachment: (options: {
                href: string;
                title?: string;
                download?: string;
                dataSize?: string | number;
                dataType?: string;
                dataLastModified?: string | number;
            }) => ReturnType;
        };
        indent: {
            increaseIndent: () => ReturnType;
            decreaseIndent: () => ReturnType;
        };
    }
}
/** The editor's font sizes: `ql-size-<size>` on a `span` (or on the bold, italic … tag Quill put it on). */
export declare const TiptapFontSize: Mark<{
    sizes: string[];
}, any>;
/**
 * Tiptap's image with Quill's attributes: its size, its float (`ql-float-*`) and alignment. Its `alt`
 * is always written, empty when the image has none, so screen readers skip it as decorative rather
 * than read its address.
 */
export declare const TiptapImage: Node<import("@tiptap/extension-image").ImageOptions, any>;
/**
 * A video, as a block the caret steps over: drawn in a wrapper the user cannot type into, so the
 * browser shows its poster frame and controls inside the editable area.
 */
export declare const TiptapVideo: Node<{
    HTMLAttributes: Record<string, unknown>;
}, any>;
/** A file link, `a.ql-attachment`, with its size, type and date as data attributes; it opens in a new tab. */
export declare const TiptapAttachment: Node<{
    HTMLAttributes: Record<string, unknown>;
}, any>;
/**
 * A paragraph's or heading's indent, 0 to 8 steps of 30 px, as Quill stored it: read from
 * `ql-indent-<n>` or a left margin, written as `margin-left`: the form earlier versions of this library
 * saved, kept to the byte so stored values move between versions unchanged (apps rely on it).
 */
export declare const TiptapIndent: Extension<{
    types: string[];
    minLevel: number;
    maxLevel: number;
}, any>;
/**
 * Shift+Enter in a list starts the next item, as Quill's did, instead of a line break inside the
 * item; elsewhere it is still a line break.
 */
export declare const ListShiftEnter: Extension<any, any>;
