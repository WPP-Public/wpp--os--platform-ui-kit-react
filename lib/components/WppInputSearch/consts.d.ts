import type { InputSearchLocales } from './types.js';
/** Every `size`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const INPUT_SEARCH_SIZES: readonly ["md", "sm"];
/** How long the dropdown takes to close: the query is emptied once it has. */
export declare const BLUR_TIME = 250;
/** The dropdown's show and hide durations. */
export declare const DROPDOWN_ANIMATION_TIME: [number, number];
/** The texts `locales` overrides, in English. */
export declare const INPUT_SEARCH_LOCALES_DEFAULTS: Required<InputSearchLocales>;
/** How close to the end of the options, in px, a scroll asks `loadMore` for the next page. */
export declare const INFINITE_SCROLL_THRESHOLD = 15;
