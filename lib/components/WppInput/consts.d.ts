import type { MaskitoOptions } from '@maskito/core';
import type { DropdownConfig } from '../../types/index.js';
import type { InputLocaleInterface, InputTypes } from './types.js';
/** Every `size`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const INPUT_SIZES: readonly ["md", "sm"];
/** Every `type`, likewise. */
export declare const INPUT_TYPES: readonly ["text", "password", "search", "number", "email", "tel", "url", "decimal"];
/** Every `helperTextType`, likewise. */
export declare const INPUT_HELPER_TEXT_TYPES: readonly ["error", "warning"];
/** The types a mask applies to; with `maskOptions`, any other renders as `text`. */
export declare const MASKABLE_INPUT_TYPES: readonly InputTypes[];
/** The input's border width in px, which the truncation check subtracts. */
export declare const INPUT_BORDER_WIDTH = 1;
/**
 * The narrowest input, in px, that shows the clear (cross) icon: 200, what the released code checks
 * and apps see. The element's `withCrossIcon` description still says 160 px; that figure was never
 * the one applied.
 */
export declare const CROSS_ICON_MIN_WIDTH = 200;
/** `type: 'decimal'` without `maskOptions.decimalPatternOptions`: digits with one `.` or `,` separator. */
export declare const DECIMAL_MASK: MaskitoOptions;
/** `labelTooltipConfig`'s default. One object, so the element's prop stays the same from render to render. */
export declare const DEFAULT_LABEL_TOOLTIP_CONFIG: DropdownConfig;
/** `locales`' defaults: the length-validation messages, and the accessible names. */
export declare const INPUT_LOCALES_DEFAULTS: InputLocaleInterface;
/** The `autocomplete` values the native input is given; any other becomes `off`. */
export declare const SELECT_AUTOCOMPLETE_VALUES: readonly string[];
