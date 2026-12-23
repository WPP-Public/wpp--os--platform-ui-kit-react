import type { DropdownConfig } from '../../types/index.js';
import type { InputCounterLocales } from './types.js';
/** Every `size`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const INPUT_COUNTER_SIZES: readonly ["md", "sm"];
/** Every `helperTextType`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const INPUT_COUNTER_HELPER_TEXT_TYPES: readonly ["error", "warning"];
/** The default `labelTooltipConfig`: the label's info tooltip positioned `fixed`. */
export declare const DEFAULT_LABEL_TOOLTIP_CONFIG: DropdownConfig;
/** The default `tooltipConfig`: no options for the message's tooltip. */
export declare const DEFAULT_TOOLTIP_CONFIG: DropdownConfig;
/** The default texts: the buttons' and the unlabelled field's names, `locales` over them. */
export declare const INPUT_COUNTER_LOCALES_DEFAULTS: InputCounterLocales;
