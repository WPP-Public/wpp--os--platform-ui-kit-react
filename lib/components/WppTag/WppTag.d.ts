import type { WppTagProps } from './types.js';
/**
 * WppTag - a short label on a coloured fill: a status, a category, a count.
 *
 * Built as Figma's Tag (1229:8136): the root is the 24 px component frame, with the colour as an
 * overlay behind its content (Figma's absolutely placed "BG" frame, at the variant's opacity), and the
 * content is Figma's "Label" frame - the `icon-start` slot and the label, each a frame of its own with
 * its own left padding.
 *
 * A label that does not fit is cut with an ellipsis and shown whole in a WppTooltip: cut by width,
 * which a ResizeObserver on the label re-checks (debounced) whenever its box changes.
 *
 * API: `./types.ts`
 */
export declare const WppTag: import("react").ForwardRefExoticComponent<WppTagProps & import("react").RefAttributes<HTMLWppTagElement>>;
