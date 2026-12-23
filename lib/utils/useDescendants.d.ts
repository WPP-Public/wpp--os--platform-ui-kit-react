/** A registered item: its root element and what it shares with the group, as of its last render. */
export interface Descendant<Data> {
    element: HTMLElement;
    data: Data;
}
/** A group's items (`docs/api/README.md` §2.10) — shared with them through the group's context. */
export interface Descendants<Data> {
    /** Every item now mounted, in page order, with its latest data. */
    items(): Array<Descendant<Data>>;
    /** Adds an item. Items call it through `useDescendant`, never directly. */
    register(element: HTMLElement, data: () => Data): {
        unregister(): void;
        changed(): void;
    };
    /**
     * Changes whenever an item joins, leaves or shares new data, so a group whose render reads
     * `items()` renders again with them.
     */
    version: number;
}
/**
 * The items of a group component (a radio group's radios, a tab list's tabs), without a DOM query:
 * each item registers its root while mounted, at any depth below the group — inside an app's own
 * wrappers, or in a popup rendered elsewhere — and `items()` lists them in page order. Put the
 * result in the group's context.
 *
 * @example
 * const descendants = useDescendants<{ value: RadioValue; disabled: boolean }>()
 * const enabled = descendants.items().filter((item) => !item.data.disabled)
 */
export declare function useDescendants<Data>(): Descendants<Data>;
/**
 * Registers this item with its group (`descendants` from the group's context; `undefined` outside
 * a group, where nothing is registered) while `ref`'s element — the item's `rootRef` — is mounted.
 * `data` is what the group reads of it (`value`, `disabled` …), as of the item's last render; when
 * it changes (shallowly), the group renders again.
 */
export declare function useDescendant<Data>(descendants: Descendants<Data> | undefined, ref: {
    readonly current: HTMLElement | null;
}, data: Data): void;
