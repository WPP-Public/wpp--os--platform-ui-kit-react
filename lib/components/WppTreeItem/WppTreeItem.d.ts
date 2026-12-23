import type { WppTreeItemProps } from './types.js';
/**
 * WppTreeItem - one row of a tree: a switcher to open its children, a checkbox in a multiple tree, an
 * icon, the title (its search matches in bold), actions shown on hover, and end content (text, a tag,
 * an avatar or a group of them); below it, its children, which open and close with a height
 * animation.
 *
 * Figma: [DS] Components 5.0 TreeItem (121763:2259) - state x isMultiple, built from its parts (.TreeItem-Child,
 * -Icon, -Checkbox, -Item, -SlotRight, -Button).
 *
 * It changes nothing itself: a click, the switcher or the checkbox fires
 * `wppTreeItemSelectChange` or `wppTreeItemOpenChange` with the item as it should become, and the
 * tree (WppTree) passes the new `item` back.
 *
 * API: `./types.ts`
 */
export declare const WppTreeItem: import("react").ForwardRefExoticComponent<WppTreeItemProps & import("react").RefAttributes<HTMLWppTreeItemElement>>;
