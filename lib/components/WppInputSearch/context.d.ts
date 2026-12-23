import type { Descendants } from '../../utils/useDescendants.js';
/** What each option shares with its search. */
export interface InputSearchOptionData {
    /** The option's `value`: what `wppChange` carries, and what `getOptionId` / `getOptionLabel` read. */
    value: unknown;
    disabled: boolean;
    nonInteractive: boolean;
}
/**
 * What a `WppInputSearch` gives the `WppListItem`s in it: their ids, whether each is selected or
 * hidden, the query they highlight, and the call that reports a choice.
 */
export interface WppInputSearchContextValue {
    /** The options, registered by each `WppListItem` in the search (`useDescendant`). */
    descendants: Descendants<InputSearchOptionData>;
    /** Each option's id, unique on the page: the input's `aria-activedescendant` points at it. */
    optionIdPrefix: string;
    /** Whether an option's value is the selected one (`getOptionId` of both equal). */
    isSelected(value: unknown): boolean;
    /** Whether `simpleSearch` filters an option out of the query's results. */
    isHidden(value: unknown): boolean;
    /** The query the options highlight; `undefined` with `highlight={false}`, each option keeping its own. */
    highlight: string | undefined;
    /**
     * Called by an option right after it emitted `wppChangeListItem`.
     * `byKeyboard`: chosen with no pointer - a key, or a screen reader's activation (a click whose
     * `detail` is 0) - rather than a mouse click.
     */
    optionChosen(value: unknown, checked: boolean, byKeyboard?: boolean): void;
}
/** `undefined` outside a search; a search's own rows (its header, "nothing found") are rendered outside it. */
export declare const InputSearchContext: import("react").Context<WppInputSearchContextValue | undefined>;
