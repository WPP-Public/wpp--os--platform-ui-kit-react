/**
 * `wpp-select`'s constants: the popup options and English texts, and the
 * tuples its story and tests use.
 */
import type { Props } from 'tippy.js';
import type { SelectLocaleInterface } from './types.js';
/** Every `type`, checked against the type both ways - the story's options, the tests' loop. */
export declare const SELECT_TYPES: readonly ["single", "multiple", "combined"];
/** Every `size`, as above. */
export declare const SELECT_SIZES: readonly ["md", "sm"];
/** The dropdown's options, `dropdownConfig` over them. */
export declare const DEFAULT_DROPDOWN_CONFIG: Partial<Props>;
/** The texts, `locales` over them. */
export declare const SELECT_LOCALES_DEFAULTS: Required<SelectLocaleInterface>;
/** What a multiple select throws when its `value` is no array. */
export declare const MULTIPLE_SELECT_SINGLE_VALUE_ERROR = "Value should be an Array in the multiple select.";
/** From this many items, `withSearch: 'auto'` shows the search field. */
export declare const MINIMUM_ITEMS_COUNT_TO_DISPLAY_SEARCH = 10;
