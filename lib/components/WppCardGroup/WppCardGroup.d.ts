import type { WppCardGroupProps } from './types.js';
/**
 * WppCardGroup - a set of `WppCard`s the user picks one of (a radio group) or several of (a checkbox
 * group). It draws nothing of its own: the cards are `WppCard`'s selectable design.
 *
 * Each card directly inside the group registers through its context (`context.ts`) and reads its
 * `size`, `withRadioOrCheckbox`, `type`, `checked` and `index` from it. A card inside another card is
 * `nested`, not the group's; a card group inside a card is a group of its own.
 *
 * A card's click, Enter or Space selects it through the group before the card's own `wppClick`
 * fires. Single: the arrow keys move the
 * selection and the focus to the next or previous enabled card, wrapping round, and one card is in
 * the tab order. `wppFocus` / `wppBlur` fire when focus enters or leaves the group.
 *
 * API: `./types.ts`
 */
export declare const WppCardGroup: import("react").ForwardRefExoticComponent<WppCardGroupProps & import("react").RefAttributes<HTMLWppCardGroupElement>>;
