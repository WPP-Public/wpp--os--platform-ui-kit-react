import type { WppInputTimePickerProps } from './types.js';
/**
 * WppInputTimePicker - a field for a time of day: type it (digits only, `hh:mm`) or pick an hour and a
 * minute from the dropdown its focus opens.
 *
 * Figma: `InputTimePicker` (78486:35665), States Hint, Hover, Filled, Disabled, Active and Active Filled
 * (78486:35663, 78492:35749, 78523:63843, 78523:63806, 78501:36013, 78501:48884, and their S
 * variants 78605:33865 ...), Validation Warning and Error (78597:39692, 78597:41481 ...), Helper text.
 *
 * The dropdown is a tippy.js popup with its options and plugins (`menuListConfig`), its two
 * listboxes portalled into it and styled by global popup classes (`wpp-time-picker-portal`).
 * The logic covers typing, pasting, the keyboard flow through the columns and when
 * `wppChange` fires (on every close).
 *
 * API: `./types.ts`
 */
export declare const WppInputTimePicker: import("react").ForwardRefExoticComponent<WppInputTimePickerProps & import("react").RefAttributes<HTMLWppInputTimePickerElement>>;
