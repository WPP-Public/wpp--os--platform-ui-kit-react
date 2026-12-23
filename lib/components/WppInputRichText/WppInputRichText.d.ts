import type { WppInputRichTextProps } from './types.js';
/**
 * A rich-text editor (Tiptap): a toolbar of formats over the text, a label above, a message and a
 * character counter under it - as Figma's Input / Rich text editor draws it. Its value is HTML, Markdown, text or Tiptap's JSON (`format`). Images, videos and
 * files are uploaded by the app, on `wppUploadRequest`.
 */
export declare const WppInputRichText: import("react").ForwardRefExoticComponent<WppInputRichTextProps & import("react").RefAttributes<HTMLWppInputRichTextElement>>;
