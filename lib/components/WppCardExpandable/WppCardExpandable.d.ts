import type { WppCardExpandableProps } from './types.js';
/**
 * WppCardExpandable - a card holding one accordion: a header that opens and closes the content below it.
 *
 * The card renders this library's `WppAccordion` (without its divider) at the card's
 * size and hands it its three slots: the header text, the actions at the end of the header row, and
 * the content. The accordion owns the disclosure (its header button, `aria-expanded`, the labelled
 * region); the card re-emits its `wppChange`, `wppFocus` and `wppBlur` as its own.
 *
 * `isExpanded` is a mutable prop: it starts from the props (`expandedByDefault` sets it at first
 * render) and follows the prop, but a toggle from the header leaves it as it was - the card's
 * `onChange` only re-emits the accordion's event. Whether the card is open right
 * now is followed separately, for its content's margins, which last until the content has collapsed.
 *
 * API: `./types.ts`.
 */
export declare const WppCardExpandable: import("react").ForwardRefExoticComponent<WppCardExpandableProps & import("react").RefAttributes<HTMLWppCardExpandableElement>>;
