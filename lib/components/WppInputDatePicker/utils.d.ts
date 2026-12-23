import type { MonthRangeNormalization, YearRangeNormalization } from './types.js';
/**
 * The names a format's `MMMM`, `MMM`, `EEEE` and `E` stand for: the calendar's own (`locales.months`,
 * `monthsShort`, `days`, `daysShort`), so a date it writes in French reads back in French. English by
 * default.
 */
export interface DateNames {
    months: string[];
    monthsShort: string[];
    days: string[];
    daysShort: string[];
}
export declare const ENGLISH_DATE_NAMES: DateNames;
/** A real date (or every date of a list): a `Date` that is not `Invalid Date`. */
export declare function isValidDate(date: unknown): boolean;
/**
 * A reader of dates written in `dateFormat`: its parts split on `separator`, the month a number or
 * a name (`MMM`, `MMMM`): `names`' first, else English, so an app's dates (`value`, `minDate`,
 * presets) read in either. A weekday (`E`, `EEEE`) is skipped, `isStringDateValid` checking it - and
 * writing the date back in `names`, so a date typed in the field must be in the calendar's language.
 * Anything else reads as an invalid date.
 */
export declare function getCurrentFormatDate(dateFormat: string, separator?: string, names?: DateNames): (date?: string) => Date;
/** Typed digits shaped into `dateFormat`: each part filled in turn, the separator after each full one. */
export declare const getFormattedDateString: (date: string | undefined, dateFormat: string, separator?: string) => {
    formattedDate: string;
    isAllMatchedPartsLength: boolean;
};
/** Where the caret goes after a key: past a separator the formatting just added, or to the end after a range's dash. */
export declare const getNextCursorPosition: (value: string, startPos: number, isAdded: boolean, separator?: string) => number;
/**
 * A range picked in the months view, normalised: the start on `startDay` (the 1st by default) of
 * its month, the end on `endDay` (the last day by default), each capped to its month's length.
 */
export declare const normalizeMonthRangeDates: (dates: Date[], config?: MonthRangeNormalization) => Date[];
/**
 * A range picked in the years view, normalised: the start on `startMonth`/`startDay` (1 January by
 * default) of its year, the end on `endMonth`/`endDay` (31 December), the day capped to its month.
 */
export declare const normalizeYearRangeDates: (dates: Date[], config?: YearRangeNormalization) => Date[];
/**
 * `date` written in `dateFormat`'s tokens (`yyyy`, `yy`, `MMMM`, `MMM`, `MM`, `M`, `dd`, `d`, and the
 * weekday's `EEEE`, `E`), as air-datepicker writes them, the names from `names`.
 */
export declare const formatDateString: (date: Date, dateFormat: string, names?: DateNames) => string;
/**
 * Whether `text` is a real date written exactly in `dateFormat`: read, then written back unchanged -
 * so `31/02/2026` (no 31 February) and `29/02/2025` (no leap year) are not, nor a part left short, nor
 * a weekday that is not the date's.
 */
export declare const isStringDateValid: (text: string, dateFormat: string, separator: string, names?: DateNames) => boolean;
export declare const startOfDay: (date: Date) => Date;
export declare const addDays: (date: Date, amount: number) => Date;
/** `amount` months on, the day kept or, past the month's end, its last day (as `date-fns`). */
export declare const addMonths: (date: Date, amount: number) => Date;
export declare const addYears: (date: Date, amount: number) => Date;
