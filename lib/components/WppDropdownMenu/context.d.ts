import type { Descendants } from '../../utils/useDescendants.js';
import type { ContainerStateType } from '../WppListItem/types.js';
/** What each item shares with its menu. */
export interface DropdownMenuItemData {
    disabled: boolean;
    hidden: boolean;
    isExtended: boolean;
    /**
     * Activates the item as a click on it would - the keyboard activation: a link item through
     * its anchor, any other item emitting `wppChangeListItem` (and toggling `checked` when `selectable`).
     */
    activate(): void;
}
/** What an item tells its menu after it emitted `wppChangeListItem`. */
export interface DropdownMenuItemChange {
    detail: {
        isSelectBasedEvent?: boolean;
        isAutocompleteBasedEvent?: boolean;
    };
    role: string;
    disabled: boolean;
    isExtended: boolean;
}
/**
 * What a `WppDropdownMenu` gives the items in its menu: their `role`, `tabIndex`, `aria-disabled`,
 * `container-state` and keyboard state, and a callback for their `wppChangeListItem`.
 */
export interface WppDropdownMenuContextValue {
    /** The items, registered by each `WppListItem` in the menu (`useDescendant`), a submenu's trigger included. */
    descendants: Descendants<DropdownMenuItemData>;
    /** The item the keyboard moved to: the menu's one tab stop, with the `tab-focus` class. */
    focused: HTMLElement | null;
    /** The item an Enter or Space held down presses. */
    active: HTMLElement | null;
    /** Each item's `containerState` once the menu has opened, over the item's own prop. */
    containerState: ContainerStateType | undefined;
    /** Called by an item right after it emitted `wppChangeListItem`: the menu closes. */
    itemChanged(change: DropdownMenuItemChange): void;
    /** A submenu's item was activated from the keyboard: the top menu hands focus back to its trigger once it closes. */
    keyboardActivated(): void;
}
/** `undefined` outside a menu: an item alone keeps its own role, tab stop and `containerState`. */
export declare const DropdownMenuContext: import("react").Context<WppDropdownMenuContextValue | undefined>;
