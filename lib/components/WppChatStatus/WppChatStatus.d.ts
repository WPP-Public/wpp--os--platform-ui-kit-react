import type { WppChatStatusProps } from './types.js';
/**
 * WppChatStatus - what a chat shows while the assistant works on its answer: a small spinner and a
 * short label.
 *
 * Figma 5.0: `ChatStatus` (107143:1795) - a 20 px row, gap/md apart, at most 600 px wide: the sm spinner
 * (foreground/brand) and the label in body-sm-base, foreground/primary. It is a polite live region
 * (`role="status"`), so a screen reader reads the label when it appears or changes; the spinner is
 * hidden from it. A label too long for the row is cut with an ellipsis - Figma's label
 * never reaches the limit.
 *
 * API: `./types.ts`
 */
export declare const WppChatStatus: import("react").ForwardRefExoticComponent<WppChatStatusProps & import("react").RefAttributes<HTMLWppChatStatusElement>>;
