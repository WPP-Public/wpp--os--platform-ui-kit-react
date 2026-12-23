/**
 * The public types of `wpp-tree-item` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { TransformSearchQuery, TreeItemEndContentProps, TreeItemHighlightOptions, TreeType } from '../WppTree/types.js';
/** The props of `wpp-tree-item`, all optional — published as `JSX.WppTreeItem`. */
interface WppTreeItemOwnProps {
    /**
     * Opens and closes its children at once, instead of animating the item's height over 350 ms.
     */
    disableOpenCloseAnimation?: boolean;
    /**
     * Shows the title plain, without the `search` matches in bold.
     */
    disableSearchHighlight?: boolean;
    /**
     * What shows at the row's end: `{ contentType: 'text' | 'tag' | 'avatar' | 'avatarGroup', props }`, the props going to a WppTypography (`body-sm-base` in `--wpp-color-foreground-secondary`, its `text` the content), a WppTag (an `icon` tag for its start icon), an XS WppAvatar or a WppAvatarGroup.
     */
    endContent?: TreeItemEndContentProps;
    /**
     * Options for the `search` match in the title: `clipBy` shortens the text between matches to that many words.
     */
    highlightOptions?: TreeItemHighlightOptions;
    /**
     * Draws the keyboard's place in the tree: the focus ring (a 1 px white and 2 px blue stroke), just inside the row's edge. The tree sets it as the arrow keys move.
     */
    isFocused?: boolean;
    /**
     * The item the row draws: its `title`, `children` (or `hasChildren`, for a switcher before they load), `open`, `selected`, `indeterminate`, `disabled`, `hidden`, `isNotSelectable`, `loadingChildren` and `loadingActions`. The row never changes it: its events carry the item as it should become.
     */
    item?: TreeType;
    /**
     * The name of the item's actions button (its `icon-end` content), already resolved - a `WppTree`
     * passes its `locales.itemActionsLabel` ("Actions for {title}") with the item's title in it.
     */
    itemActionsLabel?: string;
    /**
     * Its depth from 1: each level indents the row 20 px, and it is the row's `aria-level`.
     */
    level?: number;
    /**
     * Draws a checkbox before the title and reports `aria-checked` (`mixed` while indeterminate); a click on the row then opens it without selecting it.
     */
    multiple?: boolean;
    /**
     * Fires with the item and `open` toggled when the switcher (or a parent's row) is clicked; not when disabled. Bubbles.
     */
    onWppTreeItemOpenChange?: (event: WppTreeItemCustomEvent<TreeType>) => void;
    /**
     * Fires with the item and `selected` toggled when the row (single) or its checkbox (multiple) is clicked; not when disabled or `isNotSelectable`. Bubbles.
     */
    onWppTreeItemSelectChange?: (event: WppTreeItemCustomEvent<TreeType>) => void;
    /**
     * Its place among its siblings, from 1: its `aria-posinset`.
     */
    posInSet?: number;
    /**
     * The text searched for: its matches in the title show in bold.
     */
    search?: string;
    /**
     * How many siblings it has, itself included: its `aria-setsize`.
     */
    setSize?: number;
    /**
     * Not drawn: kept for compatibility. The title is `item.title`.
     */
    text?: string;
    /**
     * Turns `search` into the text matched in the title (`'cars!'` into `'cars'`).
     */
    transformSearchQuery?: TransformSearchQuery;
    /**
     * Cuts a title too long for the row with an ellipsis, shown whole in a tooltip on hover; without it, a long title wraps onto more lines.
     */
    withItemsTruncation?: boolean;
}
/** Internal props: on the element, never in `JSX.WppTreeItem` — for this library's own components to pass. */
interface WppTreeItemInternalProps {
    /**
     * If 'true', the component has dark theme styles applied to it.
     */
    isDarkTheme?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppTreeItem`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTreeItemProps extends WppTreeItemOwnProps, WppTreeItemInternalProps, Omit<WppBaseProps<HTMLWppTreeItemElement>, keyof WppTreeItemOwnProps | keyof WppTreeItemInternalProps> {
}
/** The own props as the element exposes them (`Components.WppTreeItem`). */
interface WppTreeItemElementProps {
    /**
     * Defines animation for open/close wpp-tree-item.
     */
    disableOpenCloseAnimation: boolean;
    /**
     * Defines words highlight in tree-item's title after search.
     */
    disableSearchHighlight: boolean;
    /**
     * Specifies the content to be displayed on the right side of the tree item. The content can be one of the following types: `avatar`, `avatarGroup`, `tag`, or `text`. Each type supports its own set of properties, which are passed through the `TreeItemEndContentProps` interface.  Example usage: - `avatar`: Display a single avatar, typically representing a user. - `avatarGroup`: Show multiple avatars grouped together. - `tag`: Render a status tag with customizable label and color. - `text`: Show a text label with optional tooltip.
     */
    endContent?: TreeItemEndContentProps;
    /**
     * Indicates highlightOptions for text highlight after search
     */
    highlightOptions: TreeItemHighlightOptions;
    /**
     * If 'true', the component has dark theme styles applied to it.
     */
    isDarkTheme?: boolean;
    /**
     * Whether this item is currently focused
     */
    isFocused?: boolean;
    /**
     * Indicates current item props
     */
    item: TreeType;
    /**
     * Name for this item's actions control, already resolved by `wpp-tree` from its locales. Passed in rather than read here so this sub-component keeps no locales API of its own.
     */
    itemActionsLabel?: string;
    /**
     * Indicates deep level of tree
     */
    level: number;
    /**
     * If 'true', it will be possible to have multiple selection
     */
    multiple: boolean;
    /**
     * Position within the set of siblings (for aria-posinset)
     */
    posInSet?: number;
    /**
     * Indicates search param
     */
    search: string;
    /**
     * Total number of siblings at this level (for aria-setsize)
     */
    setSize?: number;
    /**
     * Indicates current item title
     */
    text?: string;
    /**
     * Helper that transforms a search query to a custom string, which is then passed to the "highlightWords" library in order to match it to the provided tree item text. For example, "cars!" would be transformed to "cars"
     */
    transformSearchQuery?: TransformSearchQuery;
    /**
     * Defines truncation for wpp-tree-item
     */
    withItemsTruncation: boolean;
}
/** The event an `onWpp*` prop of `WppTreeItem` receives: its `detail`, dispatched on the element. */
export interface WppTreeItemCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppTreeItemElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTreeItem` (`docs/api/README.md` §1). */
        interface WppTreeItem extends WppTreeItemOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTreeItem`); `HTMLWppTreeItemElement` extends it. */
        interface WppTreeItem extends Readonly<WppTreeItemElementProps> {
        }
    }
}
declare global {
    /** What a `WppTreeItem` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTreeItemElement extends WppElement<Components.WppTreeItem> {
    }
}
export {};
