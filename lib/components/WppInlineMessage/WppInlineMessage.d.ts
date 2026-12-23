import type { WppInlineMessageProps } from './types.js';
/**
 * WppInlineMessage - a short status message: a validation line under a field (`s`), a tinted box
 * (`m`) or a callout with a title and actions (`l`).
 *
 * Truncation: with `showTooltipFrom` `'auto'` the message element is measured after
 * layout and again whenever it or the root resizes; with a number, the text is cut by length. A cut
 * message is wrapped in a WppTooltip holding the whole text and becomes a tab stop, so the full text
 * stays reachable by keyboard.
 *
 * The internal `isCompact` (WppBasicNode's error message) is Figma's message in the Basic Node's Error
 * state (InlineMessageLg type=error 121791:196, in the error node 115129:2712): size l as wide as its container, body-sm-base text clamped to two lines and always
 * measured, its cut shown whole in the tooltip.
 *
 * With `withMarkdown`, the message is
 * read as markdown: bold, italic and links. `marked` is imported the first time a message opts in,
 * so components that never do never load it. A message with a link always wraps in full and is never
 * cut, as a link cut off or inside a tooltip could not be reached; bold or italic alone are cut as
 * before, the tooltip and screen readers getting the plain text.
 *
 * In numeric mode the message is never measured, so a resize check cannot overwrite the length cut.
 *
 * API: `./types.ts`.
 */
export declare const WppInlineMessage: import("react").ForwardRefExoticComponent<WppInlineMessageProps & import("react").RefAttributes<HTMLWppInlineMessageElement>>;
