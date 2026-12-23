import type { TreeType } from './types.js';
/**
 * The tree's data helpers, which work on `TreeType[]`: none changes the
 * data it is given, each returns a new tree.
 */
/**
 * An item's place in a flat list of the rows on screen: its depth (1 at the top), and its place among
 * its siblings (`aria-setsize` / `aria-posinset`), counted from the data - a
 * virtualised tree renders only a window, where no sibling set is left to count. `virtualIndex` is
 * its row in the whole list, set on the rows of the window (`WppTree`'s `virtualisedNodes`).
 */
export type VisibleItem = TreeType & {
    level: number;
    ariaSetSize: number;
    ariaPosInSet: number;
    virtualIndex?: number;
};
/** Whether an item has children to open: loaded ones, or `hasChildren` for ones still to load. */
export declare const isParent: (item: TreeType) => boolean;
/** The item with this id, at any depth (ids compared as strings). */
export declare const findTreeItemById: (tree: TreeType[], id: string | number) => TreeType | undefined;
/** The item with this id, at any depth (ids compared as they are). */
export declare const findItemById: (tree: TreeType[], id: string | number) => TreeType | undefined;
/** The tree with the item of this id merged with `next`. */
export declare const updateTreeById: (tree: TreeType[], id: string | number, next: Partial<TreeType>) => TreeType[];
/** The tree with each item listed in `ids`, and every item below one, merged with what `change` returns for it. */
export declare const updateTreeByIds: (tree: TreeType[], ids: (string | number)[], change: (item: TreeType) => Partial<TreeType>, underListed?: boolean) => TreeType[];
/** Every selected item, a selected parent before its selected children. */
export declare const findSelectedItems: (tree: TreeType[]) => TreeType[];
/** The items as the app gave them: without the tree's own state (`selected`, `open`, `children` ...). */
export declare const convertToOriginalItems: (items: TreeType[]) => Partial<TreeType>[];
/** The tree with every item merged with what `change` returns for it. */
export declare const markChildrenAs: (tree: TreeType[], change: (item: TreeType) => Partial<TreeType>) => TreeType[];
/** Whether any item, at any depth, matches the search. */
export declare const hasMatch: (tree: TreeType[], search: string, matches: (item: TreeType, search: string) => boolean) => boolean;
/** Each parent's `selected` and `indeterminate` worked out again from its children. */
export declare const recalculateIndeterminateTreeState: (tree: TreeType[]) => TreeType[];
/** An item's own `data-*` keys, which its tree item carries as attributes. */
export declare const extractExtraProps: (item: TreeType) => Record<string, unknown>;
/** The rows on screen, top to bottom: every item not hidden whose parents are all open. */
export declare const getAllVisibleItems: (tree: TreeType[]) => VisibleItem[];
/** The item's parent, or `null` at the top. */
export declare const findParentOfItem: (tree: TreeType[], id: string | number, parent?: TreeType | null) => TreeType | null;
/** The item and its siblings: the list it is in. */
export declare const getSiblings: (tree: TreeType[], id: string | number) => TreeType[];
