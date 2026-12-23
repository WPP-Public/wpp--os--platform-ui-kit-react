import type { WppListItemProps } from './types.js';
/**
 * WppListItem - one row of a list, menu or dropdown: a label (and a caption under it) between an
 * optional icon, avatar or checkbox and an optional icon, text, tag, toggle or action button.
 *
 * The root takes focus (it is the tab stop, `role="presentation"` by default) and holds
 * one `ul > li` - an `a` with `linkConfig.href`. A click on the row, or Enter or Space on the root,
 * emits `wppChangeListItem`, toggling `checked` first when `selectable`; a click on a control in the
 * right slot (a toggle, an action button) is that control's, not the item's.
 *
 * API: `./types.ts`
 */
export declare const WppListItem: import("react").ForwardRefExoticComponent<WppListItemProps & import("react").RefAttributes<HTMLWppListItemElement>>;
