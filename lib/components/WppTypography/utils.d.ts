import { TYPOGRAPHY_PROPERTIES } from './consts.js';
import type { TypographyStyle, TypographyType } from './types.js';
/** Typography helpers, for the theme's styles only. */
export declare const isTypographyStyle: (type: string) => type is TypographyStyle;
type TypographyProperty = (typeof TYPOGRAPHY_PROPERTIES)[number];
/**
 * The theme token a typography style reads for a CSS property (`--wpp-font-size-sm`, `--wpp-font-weight-body-accent`,
 * `--wpp-font-family-body` …): one, or none for `text-transform` (`body-2xs-base` is uppercase without a token) and
 * for a value that is no style, which renders unstyled.
 */
export declare function getTypographyTokenNames(type: TypographyType, property: TypographyProperty): string[];
export {};
