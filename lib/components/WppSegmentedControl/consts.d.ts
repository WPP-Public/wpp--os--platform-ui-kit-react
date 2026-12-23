import type { DropdownConfig } from '../../types/index.js';
import type { SegmentedControlLocaleInterface } from './types.js';
/** Every `size`, checked against the `size` prop's type both ways - the story's options, the tests' loop. */
export declare const SEGMENTED_CONTROL_SIZES: readonly ["md", "sm"];
/** Every `variant`, checked against the `variant` prop's type both ways. */
export declare const SEGMENTED_CONTROL_VARIANTS: readonly ["text", "icon"];
/** The default accessible text, which `locales` overrides. */
export declare const SEGMENTED_CONTROL_LOCALES_DEFAULTS: SegmentedControlLocaleInterface;
/** The default `labelTooltipConfig`: the label's info tooltip positioned `fixed`. */
export declare const DEFAULT_LABEL_TOOLTIP_CONFIG: DropdownConfig;
