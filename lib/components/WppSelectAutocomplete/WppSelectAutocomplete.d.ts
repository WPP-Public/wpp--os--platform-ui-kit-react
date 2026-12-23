import type { WppSelectAutocompleteProps } from './types.js';
/**
 * WppSelectAutocomplete - a field that searches a list and picks one value or several. Typing emits the
 * query (`wppSearchValueChange`) for the app to update `list`, or, with `simpleSearch`, filters it
 * itself; picking emits `wppChange`. Several values show as their labels in the field and as removable
 * pills in the dropdown (`type: 'regular'`), or as "n selected" with the pills under the field
 * (`'extended'`).
 *
 * Figma: SelectAutocomplete (122711:17667) - Size M and S, Type Regular and Expanded, Filled, the
 * States (Idle, Hover, Focus, Focus Input, Pressed, Disabled) and Validation None, Warning and Error; the
 * dropdown's Searching, Loading and Nothing Found are SelectDropdown's (122680:15950).
 *
 * The dropdown is a tippy.js popup with its options and plugins (`menuListConfig`), its content
 * portalled into it. Focus stays in the input while the arrow keys move through the options
 * (`aria-activedescendant`, `ActiveOptionContext`); Tab from the input reaches the dropdown's own
 * controls (the pills' remove icons, Show More, the create row), and Escape there returns to it.
 *
 * API: `./types.ts`
 */
export declare const WppSelectAutocomplete: import("react").ForwardRefExoticComponent<WppSelectAutocompleteProps & import("react").RefAttributes<HTMLWppSelectAutocompleteElement>>;
