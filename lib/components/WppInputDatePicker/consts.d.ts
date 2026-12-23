/**
 * The runtime values of `wpp-input-date-picker` apps import — each released one checked against the release
 * (`test/release/`) — and the component's own constants.
 */
import type { LocaleTypes } from './types.js';
export declare const DATE_FORMAT: {
    DAY_MONTH_YEAR: string;
    MONTH_DAY_YEAR: string;
    YEAR_MONTH_DAY: string;
};
/** `size`'s values, for the story's options and the tests. */
export declare const INPUT_DATE_PICKER_SIZES: readonly ["md", "sm"];
/** `view`'s values. */
export declare const INPUT_DATE_PICKER_VIEWS: readonly ["days", "months", "years"];
/** What may separate a date's parts in `dateFormat` (`dd/MM/yyyy`, `dd.MM.yyyy` ...). */
export declare const DATE_FORMAT_SEPARATOR_PATTERN: RegExp;
/** Between a range's two dates, in the field and in `value`'s text: an en dash with a space either side. */
export declare const DATES_SEPARATOR = " \u2013 ";
/** The calendar's hide animation, in ms. */
export declare const ANIMATION_DURATION = 100;
export declare const MONTHS: string[];
export declare const MONTHS_SHORT: string[];
/** A date no format reads as valid: what an unreadable string parses to. */
export declare const INVALID_DATE = "32/32/2032";
export declare const DAYS: string[];
export declare const DAYS_SHORT: string[];
/** A format's date parts (`dd`, `MM`, `yyyy` ...). */
export declare const DATE_FORMAT_REG_EXP: RegExp;
/**
 * air-datepicker renders the calendar itself; these are its class names, which the component reads
 * and the theme's `global.css` styles (one place to check when the library is upgraded).
 */
export declare const AIR_DP_CLASS: {
    readonly root: "air-datepicker";
    readonly body: "air-datepicker-body";
    readonly cell: "air-datepicker-cell";
    readonly cells: "air-datepicker-body--cells";
    readonly nav: "air-datepicker-nav";
    readonly navAction: "air-datepicker-nav--action";
    readonly navTitle: "air-datepicker-nav--title";
    readonly button: "air-datepicker-button";
    readonly buttonsContainer: "air-datepicker--buttons";
    readonly dayNames: "air-datepicker-body--day-names";
    readonly dayName: "air-datepicker-body--day-name";
};
/** air-datepicker's state classes. */
export declare const AIR_DP_STATE: {
    readonly selected: "-selected-";
    readonly current: "-current-";
    readonly disabled: "-disabled-";
    readonly hidden: "-hidden-";
    /** A neighbouring month's day, greyed at the grid's edges. */
    readonly otherMonth: "-other-month-";
};
/** A preset's list item in the calendar popup (its class, which `global.css` styles). */
export declare const PRESET_ITEM_CLASS = "wpp-presets-item";
/** The texts: `locales` overrides any of them. */
export declare const LOCALES_DEFAULTS: LocaleTypes;
/** The first day of the week of each locale `dateLocale` may name (0 Sunday, 1 Monday ...). */
export declare const LOCALE_TO_FIRST_DAY: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6>;
