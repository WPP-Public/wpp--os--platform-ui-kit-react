import type { AvatarSize } from '../WppAvatarGroup/types.js';
import type { AvatarLocalesType } from './types.js';
/** Every `size`, checked against its type both ways — the story's options, the tests' loop. */
export declare const AVATAR_SIZES: readonly ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"];
/** Every `variant`, likewise. */
export declare const AVATAR_VARIANTS: readonly ["circle", "square"];
/**
 * The fills an avatar with no `color` picks from, at random - Figma's `dataviz/cat/1` to `/10` (Placeholder 1 to 10).
 */
export declare const AVATAR_COLORS_VARIANTS: readonly ["var(--wpp-color-dataviz-cat-1)", "var(--wpp-color-dataviz-cat-2)", "var(--wpp-color-dataviz-cat-3)", "var(--wpp-color-dataviz-cat-4)", "var(--wpp-color-dataviz-cat-5)", "var(--wpp-color-dataviz-cat-6)", "var(--wpp-color-dataviz-cat-7)", "var(--wpp-color-dataviz-cat-8)", "var(--wpp-color-dataviz-cat-9)", "var(--wpp-color-dataviz-cat-10)"];
/** An icon avatar's icon, in px, by size - Figma's Avatar Icon (16 to 64). */
export declare const AVATAR_ICON_SIZE: Record<AvatarSize, number>;
/** The English texts, the defaults of `locales`. */
export declare const AVATAR_LOCALES_DEFAULTS: AvatarLocalesType;
