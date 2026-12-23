import type { WppInputRichTextViewProps } from './types.js';
/**
 * Shows a rich-text value read-only, drawn as the editor draws its content: the same Tiptap set-up
 * as `WppInputRichText` (`formats`), the value read as `format`. No Figma design of its own: its content
 * is the editor's, in the editor's text area (Figma's padding and text style).
 */
export declare const WppInputRichTextView: import("react").ForwardRefExoticComponent<WppInputRichTextViewProps & import("react").RefAttributes<HTMLWppInputRichTextViewElement>>;
