import type { AriaProps, DropdownConfig } from '../../types/index.js';
import type { CheckboxGroupValue } from './types.js';
/** Every `direction`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const CHECKBOX_GROUP_DIRECTIONS: readonly ["column", "row"];
/** Every `helperTextType`, checked against the prop's type both ways. */
export declare const CHECKBOX_GROUP_HELPER_TEXT_TYPES: readonly ["error", "warning"];
/** The default `ariaProps`: the ids the label and the message get. */
export declare const DEFAULT_ARIA_PROPS: AriaProps;
/** The default `labelTooltipConfig`: the label's info tooltip positioned `fixed`. */
export declare const DEFAULT_LABEL_TOOLTIP_CONFIG: DropdownConfig;
/** The default `value`: nothing ticked. One array, so the default never changes identity between renders. */
export declare const DEFAULT_VALUE: CheckboxGroupValue[];
