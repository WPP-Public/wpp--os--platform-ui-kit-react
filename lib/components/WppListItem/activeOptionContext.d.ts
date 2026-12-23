/**
 * The option a combobox's arrow keys moved to - its `aria-activedescendant` - for the `WppListItem`s
 * in it: the one whose root this is draws the `wpp-list-item-active` look and opens its cut
 * label's tooltip, as a focused item would, since the combobox keeps focus in its input. `WppInputSearch`
 * and `WppSelectAutocomplete` provide it around their options; `null` everywhere else.
 */
export declare const ActiveOptionContext: import("react").Context<HTMLElement | null>;
