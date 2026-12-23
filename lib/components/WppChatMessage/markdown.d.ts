import type { Token } from 'marked';
import type { ChatImageData, ChatImageGroupToken } from './types.js';
/** A token the renderer draws: one of `marked`'s, or a group of images standing alone in a paragraph. */
export type MessageToken = Token | ChatImageGroupToken;
/** An image's source and text, from an image token or a link wrapping one. */
export declare function extractImageData(token: Token): ChatImageData | null;
/** The text's blocks, as the renderer draws them. */
export declare function getMarkdownTokens(text: string): MessageToken[];
/**
 * How much of streamed text is whole blocks, safe to draw as Markdown: up to the last blank line
 * outside a code fence, or after a closing fence. -1 inside an unclosed fence, or with no boundary yet.
 */
export declare function findSafeBoundary(text: string): number;
/** Saves an image: fetched, then offered as a download named by its text. */
export declare function downloadImage(href: string, alt: string): Promise<void>;
