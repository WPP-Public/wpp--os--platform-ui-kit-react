import type { Descendants } from '../../utils/useDescendants.js';
import type { WppTabsProps } from './types.js';
/** What each tab shares with its list. */
export interface TabsItemData {
    value: string;
    disabled: boolean;
    /** The tab's own `active`: on load, the list selects the first tab marked so if its `value` names none. */
    active: boolean;
}
/**
 * What `WppTabs` gives its tabs: each tab reads `size` and `active` from the context, the list
 * winning over the tab's own props.
 */
export interface TabsContextValue {
    /** The selected tab's `value`: a tab is `active` when its `value` is this one. */
    value: string;
    /** The tab in the Tab order: the selected one if enabled, else the first enabled, so the list can always be reached by keyboard. */
    tabStop: string | undefined;
    size: NonNullable<WppTabsProps['size']>;
    /** Selects a tab - on a tab's `wppChangeTabControlItem`. */
    select(value: string): void;
    descendants: Descendants<TabsItemData>;
}
/** `undefined` outside a `WppTabs`: a tab alone keeps its own `active` and `size`. */
export declare const TabsContext: import("react").Context<TabsContextValue | undefined>;
