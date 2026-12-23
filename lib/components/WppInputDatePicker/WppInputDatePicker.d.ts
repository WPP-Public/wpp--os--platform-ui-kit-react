import type { WppInputDatePickerProps } from './types.js';
/**
 * WppInputDatePicker - a field for a date, or a range of two: type it (in `locales.dateFormat`) or pick it
 * from the calendar the field opens. `static` shows the calendar under the field instead; a button in
 * the `trigger` slot opens it in place of the field.
 *
 * Figma: `InputDatePicker` (487:1674) - the field only: Hint, Hover, Filled, Active, Active
 * Filled and Disabled (487:1799, 487:1775, 487:1749, 487:1794, 38514:54437, 487:1818), size S
 * (38482:54515), a range (38482:55321), Error and Warning (487:1768 ...) and Helper text. Figma draws
 * no calendar: it is drawn by air-datepicker (whose instance `getInstance()` returns) and styled by
 * the theme's `global.css` popup classes (`wpp-datepicker-portal`).
 *
 * The calendar is a tippy.js popup with the options and plugins of `menuListConfig`. The logic covers
 * typing a date, the range's Apply and Clear, presets, two months side by side, and the keyboard
 * model it lays over air-datepicker's grid (a roving tab stop, arrow keys by date).
 *
 * API: `./types.ts`
 */
export declare const WppInputDatePicker: import("react").ForwardRefExoticComponent<WppInputDatePickerProps & import("react").RefAttributes<HTMLWppInputDatePickerElement>>;
