import type { Descendants } from '../../utils/useDescendants.js';
import type { CardSize, CardValue } from '../WppCard/types.js';
/** What each card shares with its group: what the group reads of its cards. */
export interface CardGroupItemData {
    value: CardValue | undefined;
    disabled: boolean;
}
/**
 * What a `WppCardGroup` gives the cards directly inside it: their `size`, `withRadioOrCheckbox`,
 * `type`, `checked` and `index`, and the `select` a card calls before its own `wppClick`.
 */
export interface WppCardGroupContextValue {
    /** The cards, registered by each `WppCard` (`useDescendant`). */
    descendants: Descendants<CardGroupItemData>;
    size: Exclude<CardSize, 'none'>;
    withRadioOrCheckbox: boolean;
    type: 'single' | 'multiple';
    /** Whether the group's value selects this card's value (0 and '0' alike). */
    isChecked(value: CardValue | undefined): boolean;
    /** Single only: the one card in the tab order (its `index` 0), the checked enabled one, else the first enabled. */
    tabStop: HTMLElement | null;
    /** Called by a card when a click, Enter or Space asks for `checked` - before the card's own `wppClick`. */
    select(detail: {
        checked: boolean;
        value: CardValue | undefined;
    }): void;
}
/**
 * A card's children see this instead of the group: a card inside another card is `nested`, not one of
 * the group's, and the group ignores its clicks. A card group inside a card gives its own
 * cards its own context.
 */
export declare const NESTED_IN_CARD = "nested-in-card";
/** `undefined` outside a group: a card alone keeps its own props. */
export declare const CardGroupContext: import("react").Context<WppCardGroupContextValue | "nested-in-card" | undefined>;
