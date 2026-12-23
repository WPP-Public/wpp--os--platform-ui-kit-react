/**
 * WppColorPicker's colour helpers: validating, converting and rounding colours, and the theme palettes.
 * They keep the released names and rounding, so a colour converts to exactly the same text as before:
 * apps compare and store the value the picker emits.
 */
import type { Theme } from '../../types/index.js';
import type { ColorTokenPathV2 } from './consts.js';
import type { ColorSection, HexValueWithOpacity } from './types.js';
export interface RgbValues {
    red: number;
    green: number;
    blue: number;
}
export interface HsvValues {
    h: number;
    s: number;
    v: number;
}
/** `rgba(...)` as its hex and opacity (`'50%'`); an unreadable one is the default grey, warned of. */
export declare function rgbaToHex(rgba: string): HexValueWithOpacity;
/** A hex and its opacity as `rgba(r, g, b, a)`. */
export declare function hexToRGBA(color: HexValueWithOpacity): string;
/** `rgba(r, g, b, a)` with every channel 0 to 255 and an alpha 0 to 1, which must be written. */
export declare function isValidRgba(rgba: string): boolean;
/** `#RGB` or `#RRGGBB` (named for six digits, though it takes three too). */
export declare const isValid6DigitHex: (hex: string) => boolean;
/** `#RRGGBB` with an optional alpha pair. */
export declare const isValid8DigitHex: (hex: string) => boolean;
/** A 2.0 colour token's CSS variable: `['border', 'state', 'brand-hover']` -> `--wpp-color-border-state-brand-hover`. */
export declare const colorTokenVariableV2: (path: ColorTokenPathV2) => string;
/** The name a 2.0 swatch is announced with: `['border', 'state', 'brand-hover']` -> `border/state/brand-hover`. */
export declare const colorTokenNameV2: (path: ColorTokenPathV2) => string;
/**
 * A 2.0 colour value as a swatch: `#rgb`, `#rrggbb`, `#rrggbbaa`, or `rgb()` / `rgba()` with commas or spaces and an
 * optional alpha (`rgb(42 49 55 / 10%)`), as 2.0 themes write them; `undefined` for anything else.
 */
export declare function parseColorV2(value: string): HexValueWithOpacity | undefined;
/**
 * The swatches of the theme palettes: from `themeColors`' `light` entry, what it lacks from the page's
 * tokens on `element`; with no `themeColors`, the page's tokens alone.
 */
export declare function getThemeColorSections(element: Element, theme?: Theme): ColorSection[];
/** `#RRGGBB` as its channels; any other length is black, warned of. */
export declare function hexToRgb(hex: string): RgbValues;
/** The contrast ratio of `hex` against white, to two places. */
export declare function contrastWithWhite(hex: string): number;
/** A hex as hue (0 to 360), saturation and value (0 to 100), rounded. */
export declare function hexToHsv(hex: string): HsvValues;
/** Channels as `#RRGGBB`, upper case. */
export declare function rgbToHex(red: number, green: number, blue: number): string;
/** Hue, saturation and value as `#RRGGBB`. */
export declare function hsvToHex(h: number, s: number, v: number): string;
