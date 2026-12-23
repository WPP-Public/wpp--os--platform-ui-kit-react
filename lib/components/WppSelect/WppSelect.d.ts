import type { WppSelectProps } from './types.js';
/**
 * WppSelect - a field that opens a list to pick from: one value (`single`), several with checkboxes
 * (`multiple`), or one beside a typed field (`combined`). The list is a tippy.js popup with the
 * options of `menuListConfig`, its `WppListItem`s rendered into `.wpp-select-portal` through
 * a portal; from ten items, or with `withSearch`, a search field filters it.
 *
 * `value` is its own: a choice changes it and fires `wppChange`; a new `value` from the
 * app replaces it, firing nothing.
 *
 * API: `./types.ts`
 */
export declare const WppSelect: import("react").ForwardRefExoticComponent<WppSelectProps & import("react").RefAttributes<HTMLWppSelectElement>>;
