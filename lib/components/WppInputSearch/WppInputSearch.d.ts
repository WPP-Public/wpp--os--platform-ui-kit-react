import type { WppInputSearchProps } from './types.js';
/**
 * WppInputSearch - a field that searches a list and picks one result. Typing emits the query
 * (`wppSearchValueChange`) for the app to update the `WppListItem` options in its default slot, or,
 * with `simpleSearch`, filters them itself; picking one emits `wppChange` and shows its label.
 *
 * Figma: `InputSearch` (491:2255) - Size M and S, States Default, Hover, Focus, Focus Loading and
 * Disabled, Filled true and false, Validation None and Error.
 *
 * The dropdown is a tippy.js popup with the menu list's options and plugins (`menuListConfig`), inside
 * the component. The options are the `WppListItem`s in the default slot, which register with
 * the search through `InputSearchContext` and take their role, selection, filter and highlight from it, and
 * their keyboard look from `ActiveOptionContext`. Focus
 * stays in the input while the arrow keys move through them (`aria-activedescendant`).
 *
 * API: `./types.ts`
 */
export declare const WppInputSearch: import("react").ForwardRefExoticComponent<WppInputSearchProps & import("react").RefAttributes<HTMLWppInputSearchElement>>;
