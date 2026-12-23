/**
 * `wpp-select-autocomplete`'s constants: the popup options and English texts, and the
 * tuples its story and tests use.
 */
import type { Props } from 'tippy.js';
import type { SelectAutocompleteLocales } from './types.js';
/** Every `size`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const SELECT_AUTOCOMPLETE_SIZES: readonly ["md", "sm"];
/** Every `type`, as above. */
export declare const SELECT_AUTOCOMPLETE_TYPES: readonly ["regular", "extended"];
/** The dropdown's options, `dropdownConfig` over them. */
export declare const DEFAULT_DROPDOWN_CONFIG: Partial<Props>;
/** The default texts, `locales` over them. */
export declare const SELECT_AUTOCOMPLETE_LOCALES_DEFAULTS: Required<SelectAutocompleteLocales>;
/** More options are asked for this many pixels before the list's end (`INFINITE_SCROLL_THRESHOLD`). */
export declare const INFINITE_SCROLL_THRESHOLD = 15;
/** The gap between the dropdown's pills, which their truncation measure counts (`PILL_MARGIN`). */
export declare const PILL_MARGIN = 8;
/** The room the ellipsis takes, kept free when fitting labels into the field (`TRUNCATION_BUFFER`). */
export declare const TRUNCATION_BUFFER = 14;
/** After the field resizes, how long before its labels are fitted again (a debounce). */
export declare const RESIZE_DEBOUNCE = 100;
