import type { InputTimePickerLocaleTypes } from './types.js';
/** Every `size`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const INPUT_TIME_PICKER_SIZES: readonly ["md", "sm"];
/** Every `minutesInterval`, checked against the prop's type both ways. */
export declare const INPUT_TIME_PICKER_MINUTES_INTERVALS: readonly [1, 5, 10, 15];
/** The default `placeholder`, and the edit mask an empty field shows while it is focused. */
export declare const PLACEHOLDER = "hh:mm";
/** The English texts `locales` overrides: the accessible names, and the paste error. */
export declare const INPUT_TIME_PICKER_LOCALES_DEFAULTS: Required<InputTimePickerLocaleTypes>;
/** The hours column: 00 to 23. */
export declare const HOURS: string[];
/** No hour and no minute selected. */
export declare const DEFAULT_CHECKED_TIME_VALUES: {
    hoursIndex: number;
    minutesIndex: number;
};
/** How far above a selected item its column scrolls to, so the item is not flush with the top. */
export declare const TOP_PADDING = 8;
/** The default `width`. */
export declare const DEFAULT_WIDTH_VALUE = "198px";
export declare const isValidHour: (value: string) => boolean;
export declare const isValidMinutes: (value: string) => boolean;
