import type { DropdownConfig } from '../../types/index.js';
import type { MaskOptions } from '../WppInput/types.js';
import type { ColorPickerLocales } from './types.js';
export declare const COLOR_PICKER_TYPES: readonly ["hex", "rgba"];
export declare const COLOR_PICKER_MODES: readonly ["theme", "custom", "theme and custom"];
/** The colour shown with no valid `initialColor`. */
export declare const DEFAULT_VALUE_HEX = "#D9D9D9";
export declare const DEFAULT_VALUE_RGBA = "rgba(217, 217, 217, 1)";
/** The plus button that saves a colour shows while fewer are saved. */
export declare const MAXIMUM_NUMBER_OF_SAVED_COLORS = 33;
/** The RGB inputs, in order: each its `name` and its class (`<name>-input`). */
export declare const RGB_INPUTS: readonly ["red", "green", "blue"];
export type RgbInputName = (typeof RGB_INPUTS)[number];
/** A channel, 0 to 255, whole. */
export declare const RGB_INPUT_CONFIG: MaskOptions;
/** The opacity, 0 to 100, whole, with its "%". */
export declare const OPACITY_INPUT_CONFIG: MaskOptions;
/** The dropdown's tippy.js options, which `dropdownConfig` overrides. */
export declare const DEFAULT_DROPDOWN_CONFIG: DropdownConfig;
/** A theme colour token, by its path under `color`: `['background', 'state', 'brand-hover']`. */
export type ColorTokenPathV2 = string[];
/**
 * The theme's sections, in its own structure and naming (Figma "[DS] Foundations" → "Semantic Color"):
 * one section per entity (foreground, background, border) and per dataviz palette, one
 * row per role family. The shadow colours are left out: they exist only for elevation.
 */
export declare const THEME_V2_SECTIONS: {
    title: string;
    rows: ColorTokenPathV2[][];
}[];
/** The default locales: the field's, the dropdown's and its controls' texts, `locales` over them. */
export declare const COLOR_PICKER_LOCALES_DEFAULTS: ColorPickerLocales;
