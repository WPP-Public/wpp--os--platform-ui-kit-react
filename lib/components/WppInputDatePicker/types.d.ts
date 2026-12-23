/**
 * The public types of `wpp-input-date-picker` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { DATE_FORMAT } from './consts.js';
import type { AirDatepickerLocale } from 'air-datepicker';
export type InputDatePickerView = 'days' | 'months' | 'years';
export interface InputDatePickerEventDetail {
    date: Date | Date[];
    formattedDate: string | string[] | Date | Date[];
    name?: string;
}
export interface InputDatePickerClearEventDetail {
    clear: boolean;
}
export type DateFormatType = typeof DATE_FORMAT.DAY_MONTH_YEAR | typeof DATE_FORMAT.MONTH_DAY_YEAR | typeof DATE_FORMAT.YEAR_MONTH_DAY;
export interface LocaleTypes extends Partial<AirDatepickerLocale> {
    dateFormat: DateFormatType;
    /**
     * Label for the range datepicker's apply button.
     * Defaults to 'Apply'.
     */
    apply: string;
    /**
     * Label for the range datepicker's clear button.
     * Defaults to 'Clear all'.
     */
    clear: string;
    /**
     * Custom error message shown when the user types an invalid date.
     * Defaults to 'Invalid date format'.
     */
    invalidDateMessage?: string;
    /**
     * Accessible name for the clear (erase) button announced to screen readers.
     * Defaults to 'Erase date'.
     */
    eraseDateLabel?: string;
    /**
     * Accessible name for the calendar popup (dialog) announced to screen readers.
     * Defaults to 'Choose date'.
     */
    calendarLabel?: string;
    /**
     * Accessible name for the previous-period navigation chevron.
     * Defaults to 'Previous month'.
     */
    previousMonthLabel?: string;
    /**
     * Accessible name for the next-period navigation chevron.
     * Defaults to 'Next month'.
     */
    nextMonthLabel?: string;
    /**
     * The locale string used to determine date-related properties like `firstDay`.
     * Example: 'en-US', 'fr-FR', etc.
     */
    dateLocale?: 'en-US' | 'en-GB' | 'fr-FR' | 'ar-SA' | 'de-DE' | 'es-ES' | 'it-IT' | 'ja-JP' | 'ko-KR' | 'nl-NL' | 'pt-BR' | 'ru-RU' | 'tr-TR' | 'zh-CN' | 'zh-TW';
}
export type AirDatepickerTypes = import('air-datepicker', { with: { 'resolution-mode': 'require' } }).default;
export type InputDatePickerLabelConfig = LabelConfig;
export interface IPreset {
    label: string;
    value: string[];
}
/**
 * Configuration for normalizing month range dates.
 * When using `view="months"` with `range`, this config allows automatic
 * normalization of selected dates to specific days of the month.
 */
export interface MonthRangeNormalization {
    /**
     * If `true`, enables month range normalization when `view="months"` and `range` are set.
     * @default true
     */
    enabled: boolean;
    /**
     * The day to use for the start date of the range.
     * @default 'first' (1st day of the month)
     */
    startDay?: 'first' | number;
    /**
     * The day to use for the end date of the range.
     * @default 'last' (last day of the month)
     */
    endDay?: 'last' | number;
}
/**
 * Configuration for normalizing year range dates.
 * When using `view="years"` with `range`, this config allows automatic
 * normalization of selected dates to a specific month/day boundary.
 */
export interface YearRangeNormalization {
    /**
     * If `true`, enables year range normalization when `view="years"` and `range` are set.
     * @default true
     */
    enabled: boolean;
    /**
     * Month (1-12) to use for the start date of the range.
     * @default 'first' (January)
     */
    startMonth?: 'first' | number;
    /**
     * Day to use for the start date of the range.
     * @default 'first' (1st day of the start month)
     */
    startDay?: 'first' | number;
    /**
     * Month (1-12) to use for the end date of the range.
     * @default 'last' (December)
     */
    endMonth?: 'last' | number;
    /**
     * Day to use for the end date of the range.
     * @default 'last' (last day of the end month)
     */
    endDay?: 'last' | number;
}
/** The props of `wpp-input-date-picker`, all optional — published as `JSX.WppInputDatePicker`. */
interface WppInputDatePickerOwnProps {
    /**
     * Kept for compatibility, and has no effect: the calendar always opens on the page's highest container (`#root`, `#app` or `body`), where nothing clips it.
     */
    appendToListWrapper?: boolean;
    /**
     * Focuses the field on load, with the keyboard ring, and opens the calendar beside it; a date can still be typed. No effect on a `static` datepicker.
     */
    autoFocus?: boolean;
    /**
     * Fades the whole control, label included, to 40% opacity (`--wpp-opacity-40`) over its idle look, disables the input and the clear icon, and keeps the calendar closed.
     */
    disabled?: boolean;
    /**
     * tippy.js options for the calendar popup (`placement`, `offset`, `onShow` ...), over the defaults: below the field, 8 px under it (4 px under a trigger), flipping above it when there is no room. All options: https://atomiks.github.io/tippyjs/v6/all-props/
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The label above the field (`text`, an info `icon` with its `description`), which names the field. Not shown with a `trigger` button.
     */
    labelConfig?: InputDatePickerLabelConfig;
    /**
     * tippy.js options for the label's info-icon tooltip.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The texts, in the app's language: `dateFormat` (how dates are typed and read, `dd/MM/yyyy` by default), the month and day names, `apply` and `clear`, the accessible names (`calendarLabel`, `eraseDateLabel`, `previousMonthLabel`, `nextMonthLabel`) and `invalidDateMessage`. `dateLocale` sets the week's first day (else `firstDay`, Monday by default).
     */
    locales?: Partial<LocaleTypes>;
    /**
     * The last date that can be picked, in `locales.dateFormat`: later dates are disabled, and a value after it is cleared.
     */
    maxDate?: string;
    /**
     * Cuts the message to this many characters, the whole text in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * The text under the field: helper text, or a warning or an error with `helperTextType`. It replaces the component's own error for a date typed wrong.
     */
    helperText?: string;
    /**
     * `'warning'`: a `--wpp-color-border-warning` border. `'error'`: a `--wpp-color-border-negative` border, the message read out at once and the field marked invalid. Unset: `helperText` is helper text.
     */
    helperTextType?: InputMessageTypes;
    /**
     * The first date that can be picked, in `locales.dateFormat`: earlier dates are disabled, and a value before it is cleared.
     */
    minDate?: string;
    /**
     * With `range` in the `months` view: the range's start moves to `startDay` of its month (the 1st by default) and its end to `endDay` (the last day). `{ enabled: false }` keeps the days picked.
     */
    monthRangeNormalization?: MonthRangeNormalization;
    /**
     * The input's form field name, given back in `wppChange`'s detail.
     */
    name?: string;
    /**
     * Emitted when the input loses focus
     */
    onWppBlur?: (event: WppInputDatePickerCustomEvent<void>) => void;
    /**
     * Emitted when a date is chosen.
     */
    onWppChange?: (event: WppInputDatePickerCustomEvent<InputDatePickerEventDetail>) => void;
    /**
     * Emitted when a date is cleared.
     */
    onWppDateClear?: (event: WppInputDatePickerCustomEvent<InputDatePickerClearEventDetail>) => void;
    /**
     * Emitted when the input receives focus
     */
    onWppFocus?: (event: WppInputDatePickerCustomEvent<FocusEvent>) => void;
    /**
     * The hint in the empty field; by default the format (`dd/MM/yyyy`, or two of it for a range).
     */
    placeholder?: string;
    /**
     * With `range`: ranges listed beside the calendar (`label`, and `value` as two dates in `locales.dateFormat`), previewed on hover and chosen with a click.
     */
    presets?: IPreset[];
    /**
     * Picks two dates, applied with the calendar's Apply (or kept when it closes): the field is 264 px wide and `value` is two dates.
     */
    range?: boolean;
    /**
     * Without it, the label reads "(Optional)".
     */
    required?: boolean;
    /**
     * With `presets`: the list after the calendar instead of before it.
     */
    reverseLayout?: boolean;
    /**
     * `md`: a 40 px field with 8 px corners. `sm`: 32 px with 6 px corners.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md';
    /**
     * Shows the calendar under the field, always open, instead of in a popup.
     */
    static?: boolean;
    /**
     * A second click on the chosen date unselects it (in a range, once both ends are picked). `false` keeps it selected.
     */
    toggleSelected?: boolean;
    /**
     * tippy.js options for the tooltip of a message cut by `maxHelperTextLength`.
     */
    tooltipConfig?: DropdownConfig;
    /**
     * The date, in `locales.dateFormat` (`'10/04/2022'`), or two for a `range` (`['10/04/2022', '21/04/2022']`); an empty string or array clears it. Selected on load, which emits `wppChange`.
     */
    value?: string | string[];
    /**
     * What the calendar picks: `days` (a date), `months` (a month, for a format like `MMMM yyyy`) or `years`.
     */
    view?: InputDatePickerView;
    /**
     * The field's width (`'320px'`). By default 196 px for a date, 264 px for a range or a format other than `dd/MM/yyyy`.
     */
    width?: string;
    /**
     * With `range`: two months side by side, so a range across a month's end is picked without moving, with Clear all and Apply under both.
     */
    withDoubleCalendar?: boolean;
    /**
     * With `range` in the `years` view: the range's start moves to `startMonth`/`startDay` (1 January by default) and its end to `endMonth`/`endDay` (31 December).
     */
    yearRangeNormalization?: YearRangeNormalization;
}
/**
 * The component's props: its own props (`JSX.WppInputDatePicker`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputDatePickerProps extends WppInputDatePickerOwnProps, Omit<WppBaseProps<HTMLWppInputDatePickerElement>, keyof WppInputDatePickerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputDatePicker`). */
interface WppInputDatePickerElementProps {
    /**
     * If `true`, the wpp-datepicker-portal containing the datepicker will be appended to the `#container` By default it is false, meaning that the wpp-datepicker-portal will be appended to the document.body in order to avoid clipping issues by the parent
     */
    appendToListWrapper?: boolean;
    /**
     * If `true`, the input is focused on page load and the calendar opens with it. Focus stays in the input, so a date can still be typed. Has no effect on a `static` datepicker, whose calendar is always visible.
     */
    autoFocus: boolean;
    /**
     * If `true`, the datepicker input is disabled
     */
    disabled: boolean;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Indicates label config
     */
    labelConfig?: InputDatePickerLabelConfig;
    /**
     * Dropdown config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Defines the datepicker locale, uses English by default.
     * @remarks - `firstDay` determines the starting day of the week and acts as a fallback if `dateLocale` is not provided. - `dateLocale` is used to automatically infer date-related properties, like `firstDay`.
     */
    locales: Partial<LocaleTypes>;
    /**
     * Defines the maximal datepicker date.
     */
    maxDate?: string;
    /**
     * Indicates datepicker input message maximum length
     */
    maxHelperTextLength?: number;
    /**
     * Indicates datepicker message
     */
    helperText?: string;
    /**
     * Indicates datepicker message type
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the minimal datepicker date.
     */
    minDate?: string;
    /**
     * Configuration for normalizing month range dates. When using `view="months"` with `range`, this option allows automatic normalization of selected dates to specific days. By default, normalizes start date to the 1st day and end date to the last day of their respective months.
     * @example // Enable normalization with defaults (1st and last day) monthRangeNormalization={{ enabled: true }}
     * @example // Custom days: start on 15th, end on 20th monthRangeNormalization={{ enabled: true, startDay: 15, endDay: 20 }}
     */
    monthRangeNormalization?: MonthRangeNormalization;
    /**
     * Indicates datepicker name
     */
    name?: string;
    /**
     * Defines the input placeholder.
     */
    placeholder?: string;
    /**
     * An array of preset date ranges that the user can quickly select from the datepicker. This prop is available only for the range-datepicker. The format of the dates within each preset item should match the dateFormat provided to the component.
     */
    presets: IPreset[];
    /**
     * If the range mode is enabled.
     */
    range: boolean;
    /**
     * If `true`, the datepicker input is required
     */
    required: boolean;
    /**
     * Reverse layout for the range datepicker with a preset list
     */
    reverseLayout: boolean;
    /**
     * Defines the datepicker size.
     */
    size: 'sm' | 'md';
    /**
     * If the datepicker is always visible.
     */
    static: boolean;
    /**
     * If `true`, any selected date can be unselected by clicking on it again.
     */
    toggleSelected: boolean;
    /**
     * Defines the tooltip configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines the input value.
     */
    value: string | string[];
    /**
     * Defines datepicker view
     */
    view: InputDatePickerView;
    /**
     * Defines the width of the datepicker. If it is undefined, the datepicker will take the default value (200px single datepicker, 260px range datepicker).
     */
    width?: string;
    /**
     * If `true`, the range datepicker shows two consecutive months side by side, so a range spanning a month boundary can be picked without navigating. Only applies when `range` is `true`; ignored otherwise. Works with `presets`.
     */
    withDoubleCalendar: boolean;
    /**
     * Configuration for normalizing year range dates. When using `view="years"` with `range`, this option allows automatic normalization of selected dates to specific month/day boundaries. By default, normalizes start date to January 1st and end date to December 31st of their respective years.
     * @example // Enable normalization with defaults (Jan 1st and Dec 31st) yearRangeNormalization={{ enabled: true }}
     * @example // Custom: start on Apr 1st, end on Mar 31st (fiscal year) yearRangeNormalization={{ enabled: true, startMonth: 4, startDay: 1, endMonth: 3, endDay: 31 }}
     */
    yearRangeNormalization?: YearRangeNormalization;
}
/** The component's ref methods. */
interface WppInputDatePickerMethods {
    /**
     * Method that returns a datepicker instance which allows manipulating all props and changing them as necessary. [Read more](https://air-datepicker.com/docs).
     */
    getInstance(): Promise<AirDatepickerTypes>;
    /**
     * Method that sets focus on the input.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppInputDatePicker` receives: its `detail`, dispatched on the element. */
export interface WppInputDatePickerCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInputDatePickerElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputDatePicker`, this library's `JSX.WppInputDatePicker` (`docs/api/README.md` §1). */
        interface WppInputDatePicker extends WppInputDatePickerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputDatePicker`); `HTMLWppInputDatePickerElement` extends it. */
        interface WppInputDatePicker extends Readonly<WppInputDatePickerElementProps>, WppInputDatePickerMethods {
        }
    }
}
declare global {
    /** What a `WppInputDatePicker` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputDatePickerElement extends WppElement<Components.WppInputDatePicker> {
    }
}
export {};
