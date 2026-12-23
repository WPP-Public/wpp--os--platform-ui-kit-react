/**
 * The public types of `wpp-tree` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface TreeItemIconsType {
    icon: string;
    name: string;
}
export type TreeItemEndContentType = 'avatar' | 'avatarGroup' | 'tag' | 'text';
export interface TreeItemEndContentProps {
    contentType: TreeItemEndContentType;
    props?: any;
}
export interface TreeType {
    title: string;
    search?: string;
    id: number | string;
    children?: TreeType[];
    hasChildren?: boolean;
    loadingChildren?: boolean;
    selected?: boolean;
    isNotSelectable?: boolean;
    loadingActions?: boolean;
    disabled?: boolean;
    checked?: boolean;
    indeterminate?: boolean;
    iconStart?: TreeItemIconsType;
    iconEnd?: TreeItemIconsType;
    iconsStart?: TreeItemIconsType[];
    iconsEnd?: TreeItemIconsType[];
    hidden?: boolean;
    open?: boolean;
    endContent?: TreeItemEndContentProps;
    [key: string]: any;
}
export interface SkeletonProps {
    variant?: 'rectangle' | 'circle';
    width?: string | number;
    height?: string | number;
    /** Number of skeleton rows to show while loading children */
    count?: number;
}
/**
 * Response from the loadChildren function.
 * Returns all children for a node at once.
 */
export interface TreeLoadChildrenResponse {
    items: TreeType[];
}
/**
 * Configuration for lazy loading tree nodes.
 *
 * When a node with `hasChildren: true` is expanded:
 * 1. Skeleton loading indicators are shown
 * 2. `loadChildren` is called to fetch the children
 * 3. All children are rendered at once when the data arrives
 *
 * Note: This is NOT for infinite scroll/pagination.
 * Tree is meant for structured navigation, not large datasets.
 * If you have 100s of items, use autocomplete with backend search instead.
 */
export interface TreeLazyConfig {
    /**
     * Async function to load children for a node.
     * Called when a node with `hasChildren: true` is expanded.
     * Should return all children at once.
     */
    loadChildren: (item: TreeType) => Promise<TreeLoadChildrenResponse>;
    /**
     * Skeleton configuration for loading state.
     * Shows skeleton rows while children are being fetched.
     */
    skeleton?: SkeletonProps;
}
export interface TreeLocaleType {
    nothingFound: string;
    loadingTree: string;
    /** Fallback name for the tree itself when the consumer passes no `label`. */
    treeLabel: string;
    /** Name for an item's actions menu. `{title}` is replaced with the item's title. */
    itemActionsLabel: string;
}
export type TransformSearchQuery = (search: string) => string;
export interface TreeItemSearchConfig {
    /**
     * Options for highlighting matched items.
     */
    highlightOptions?: TreeItemHighlightOptions;
    /**
     * A function to transform the search query before processing.
     */
    transformSearchQuery?: TransformSearchQuery;
    /**
     * A function to determine whether the search query matches.
     * This function receives the tree item such that more advanced searches can be done.
     */
    isMatchingSearch?: (item: TreeType, search: string) => boolean;
}
export interface TreeItemHighlightOptions {
    clipBy?: number;
    matchExactly?: boolean;
}
export type TreeChangeEventDetail = {
    treeState: TreeType[];
    currentItem?: TreeType;
    selectedItems?: (TreeType | null)[];
    selectedOriginalItems?: Partial<TreeType>[];
    reason: 'open' | 'select' | 'search' | 'clear';
};
export type TreeActionClickEventDetail = {
    id: string | number;
    name: string;
    item: TreeType;
    place: 'start' | 'end';
};
/** The props of `wpp-tree`, all optional — published as `JSX.WppTree`. */
interface WppTreeOwnProps {
    /**
     * The items, each with its `children`. The tree keeps its own copy: each click, key or ref method
     * changes it and fires `onWppChange` with the new `treeState`, to write back here.
     */
    data: TreeType[];
    /**
     * Ids selected once the tree has loaded, with every item below each: one `onWppChange` (`reason:
     * 'select'`). Disabled and `isNotSelectable` items stay unselected. More than one in a single tree
     * shows no items and logs an error.
     */
    defaultSelectedIds?: (string | number)[];
    /**
     * Opens and closes parents at once: no height animation as their children show and hide.
     */
    disableOpenCloseAnimation?: boolean;
    /**
     * Shows titles plain: the words matching `search` are not set in bold.
     */
    disableSearchHighlight?: boolean;
    /**
     * The tree's accessible name, which screen readers announce on entering it. Visible text does not
     * name it: set this.
     */
    label?: string;
    /**
     * Loads a parent's children as it opens: for an item with `hasChildren: true` and no `children`,
     * `loadChildren(item)` is called and skeleton rows (`skeleton.count`, default 1, `skeleton.height`
     * px tall, default 32) show below it until they arrive; `onWppChange` fires then. None: it closes
     * again with `hasChildren: false`. A failure closes it.
     */
    lazyConfig?: TreeLazyConfig;
    /**
     * Rows of skeletons (`skeletonNumberItems`) in place of the items, announced as
     * `locales.loadingTree`; the keys do nothing.
     */
    loading?: boolean;
    /**
     * The tree's text: `nothingFound` (default 'No result') when nothing matches the search or there
     * is no `data`, and `loadingTree` (default 'Loading tree'), the skeletons' name while `loading`.
     */
    locales?: Partial<TreeLocaleType>;
    /**
     * A checkbox on each item, and any number selected: a parent's box selects or clears everything
     * below it, and shows a dash while only some is selected. Off: one item at most, selected by a
     * click on its row.
     */
    multiple?: boolean;
    /**
     * An item's action icon clicked: `iconStart` or `iconEnd`, or an entry of the menu `iconsStart` or
     * `iconsEnd` opens. `detail`: the item, its `id`, the icon's `name` and `place` ('start' or
     * 'end'). Not while the item has `loadingActions`.
     */
    onWppActionClick?: (event: WppTreeCustomEvent<TreeActionClickEventDetail>) => void;
    /**
     * The tree changed: an item opened or closed (`reason: 'open'`), selected (`'select'`), the search
     * changed (`'search'`) or `clearAll()` ran (`'clear'`). `detail.treeState` is the tree to pass
     * back as `data`; `selectedItems` the selected items, and `selectedOriginalItems` the same without
     * the tree's own keys.
     */
    onWppChange?: (event: WppTreeCustomEvent<TreeChangeEventDetail>) => void;
    /**
     * Filters the tree as it changes: `onWppChange` (`reason: 'search'`) brings a `treeState` with the
     * items whose title has a word containing one of its words shown, their parents open, and the rest
     * hidden; matches show in bold. Emptied: every item shown again, closed.
     */
    search?: string;
    /**
     * How `search` matches: `isMatchingSearch(item, search)` in place of the title test,
     * `transformSearchQuery` to change the query before the bold matches are found, and
     * `highlightOptions` for them.
     */
    searchConfig?: TreeItemSearchConfig;
    /**
     * How many skeleton rows `loading` shows.
     */
    skeletonNumberItems?: number;
    /**
     * Cuts a title too long for its row with an ellipsis, shown whole in a tooltip on hover or when
     * the keys reach it. Off: it wraps onto more lines.
     */
    withItemsTruncation?: boolean;
    /**
     * Draws only the rows in view, for a long tree: the tree scrolls inside itself (give it a height;
     * 500 px until it has one), its items one flat list of 32 px rows.
     */
    withVirtualisation?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppTree`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTreeProps extends WppTreeOwnProps, Omit<WppBaseProps<HTMLWppTreeElement>, keyof WppTreeOwnProps> {
}
/** The own props as the element exposes them (`Components.WppTree`). */
interface WppTreeElementProps {
    /**
     * Defines the tree data.
     */
    data: TreeType[];
    /**
     * Default selected ids list
     */
    defaultSelectedIds: (string | number)[];
    /**
     * Defines animation for open/close wpp-tree-item.
     */
    disableOpenCloseAnimation: boolean;
    /**
     * Defines words highlight in tree-item's title after search.
     */
    disableSearchHighlight: boolean;
    /**
     * Accessible label for the tree component. Provides a name for the tree that assistive technologies can announce.
     */
    label?: string;
    /**
     * Lazy loading configuration for dynamically loading children. When a node with `hasChildren: true` is expanded, skeleton loaders are shown while children are fetched, then all children render at once.
     */
    lazyConfig?: TreeLazyConfig;
    /**
     * Defines loading state
     */
    loading?: boolean;
    /**
     * Defines the component locale types.
     */
    locales: Partial<TreeLocaleType>;
    /**
     * If several items could be selected.
     */
    multiple: boolean;
    /**
     * Indicates search value
     */
    search?: string;
    /**
     * Defines the component locale types.
     */
    searchConfig: TreeItemSearchConfig;
    /**
     * Defines number of loading skeleton items
     */
    skeletonNumberItems?: number;
    /**
     * Defines truncation for wpp-tree-item
     */
    withItemsTruncation: boolean;
    /**
     * Defines whether or not the wpp-tree uses virtualisation as an optimization technique. Useful when there is a large set of list-items that need to be displayed.
     */
    withVirtualisation?: boolean;
}
/** The component's ref methods. */
interface WppTreeMethods {
    clearAll(): Promise<void>;
    /**
     * Collapses all tree nodes. Disabled nodes and their descendants are skipped and remain unchanged. Emits a `wppChange` event with the updated tree state.
     */
    collapseAll(): Promise<void>;
    /**
     * Expands all tree nodes. Disabled nodes and their descendants are skipped and remain unchanged. If lazy loading is configured, children for open nodes with `hasChildren: true` will be preloaded. Emits a `wppChange` event with the updated tree state.
     */
    expandAll(): Promise<void>;
    recalculateTreeWidth(): Promise<void>;
    /**
     * Scrolls the tree back to its first item.  With `withVirtualisation` the scrollable element is inside the component, not its root, so setting `scrollTop` (or calling `scroll()`) on the root has no effect. Call this method after replacing `data` with a different list — moving between wizard steps, for example — to bring the tree back to the top.  The jump is instant rather than smooth (unlike `wpp-chat`'s `scrollToBottom()`): the list being scrolled away from is usually the one that has just been replaced, and every intermediate offset of a smooth scroll would re-render the virtualisation window.
     */
    scrollToTop(): Promise<void>;
    selectAll(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppTree` receives: its `detail`, dispatched on the element. */
export interface WppTreeCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppTreeElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTree`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppTree extends WppTreeOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTree`); `HTMLWppTreeElement` extends it. */
        interface WppTree extends Readonly<WppTreeElementProps>, WppTreeMethods {
        }
    }
}
declare global {
    /** What a `WppTree` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTreeElement extends WppElement<Components.WppTree> {
    }
}
export {};
