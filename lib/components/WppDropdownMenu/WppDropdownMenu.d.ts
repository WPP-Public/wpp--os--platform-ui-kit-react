import type { WppDropdownMenuProps } from './types.js';
/**
 * WppDropdownMenu - a menu that opens from its trigger (the `trigger-element` slot) and lists the
 * default slot's items (`WppListItem`, `WppMenuGroup`, another `WppDropdownMenu` for a submenu).
 *
 * The menu is a tippy.js popup with the menu's options and plugins (`menuListConfig`), its items
 * rendered into a `ul.wpp-list` through a portal - its box is the global popup class
 * (`global.css`: background/elevated, padding/xl above and below and padding/md at the sides, radius/sm,
 * shadow/md, as Figma's DropdownMenu draws it, 122726:6403). The items take the menu's roles and
 * keyboard focus through the context (`context.ts`).
 *
 * A `WppListItem` as the trigger makes it a submenu: it opens to the
 * right on hover or focus; its row draws no state of its own while it is open (Figma 5.0 draws no
 * expanded item).
 *
 * API: `./types.ts`
 */
export declare const WppDropdownMenu: import("react").ForwardRefExoticComponent<WppDropdownMenuProps & import("react").RefAttributes<HTMLWppDropdownMenuElement>>;
