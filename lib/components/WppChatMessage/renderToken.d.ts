import type { ReactNode } from 'react';
import type { MessageToken } from './markdown.js';
/**
 * The name of the download button over a response's image, from the message's `locales`
 * (`downloadImageAction`): provided by the message, as its tokens render outside it.
 */
export declare const DownloadImageLabel: import("react").Context<string>;
/**
 * The name of the copy button in a code block, from the message's `locales` (`copyAction`): provided by
 * the message, as its tokens render outside it.
 */
export declare const CopyCodeLabel: import("react").Context<string>;
/**
 * One Markdown block or inline span as this library draws it: text in
 * WppTypography, links, lists, tables, quotes, code and images. Raw HTML in the text is dropped.
 */
export declare function renderToken(token: MessageToken, role: string, key?: number | string): ReactNode;
