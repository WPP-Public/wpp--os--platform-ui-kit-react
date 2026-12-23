/**
 * The public types of `wpp-card-group` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { CardSize, CardValue } from '../WppCard/types.js';
export type CardGroupValue = CardValue | CardValue[];
export interface CardGroupChangeEventDetail {
    value: CardGroupValue;
    name?: string;
}
/** The props of `wpp-card-group`, all optional — published as `JSX.WppCardGroup`. */
interface WppCardGroupOwnProps {
    /**
     * Single only: clicking the selected card again clears the selection (`value` becomes `''`). Off,
     * the selected card stays selected.
     */
    allowEmptySelection?: boolean;
    /**
     * ARIA attributes for the group - `labelledby` names it (the id of its visible title).
     */
    ariaProps?: AriaProps;
    /**
     * Several cards can be selected (checkboxes; `value` a list); off, one (radios; `value` one value).
     */
    multiple?: boolean;
    /**
     * The group's name, sent with each `wppChange`.
     */
    name?: string;
    /**
     * Fires when focus leaves the group, with the browser's `blur` event - not as it moves between cards.
     */
    onWppBlur?: (event: WppCardGroupCustomEvent<FocusEvent>) => void;
    /**
     * Fires when a card is clicked or chosen with the keys, with the group's `value` and `name`.
     */
    onWppChange?: (event: WppCardGroupCustomEvent<CardGroupChangeEventDetail>) => void;
    /**
     * Fires when focus enters the group, with the browser's `focus` event - not as it moves between cards.
     */
    onWppFocus?: (event: WppCardGroupCustomEvent<FocusEvent>) => void;
    /**
     * Marks the group required for screen readers.
     */
    required?: boolean;
    /**
     * The size of every card in the group (`WppCard`'s `size`), overriding each card's own.
     * Figma's names: `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: Exclude<CardSize, 'none'>;
    /**
     * The selected card's value (single) or values (multiple). The group changes it itself as cards are
     * chosen, and emits `wppChange`; a new value given here selects those cards.
     */
    value?: CardGroupValue;
    /**
     * Each card shows its radio (single) or checkbox (multiple) at its top right.
     */
    withRadioOrCheckbox?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppCardGroup`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppCardGroupProps extends WppCardGroupOwnProps, Omit<WppBaseProps<HTMLWppCardGroupElement>, keyof WppCardGroupOwnProps> {
}
/** The own props as the element exposes them (`Components.WppCardGroup`). */
interface WppCardGroupElementProps {
    /**
     * If `true`, single card group require no card selection and can be empty. Users can deselect a card by clicking it again.
     */
    allowEmptySelection: boolean;
    /**
     * Contains the `aria-` props for component
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the card group will give possibility to select multiple cards
     */
    multiple: boolean;
    /**
     * Indicates the card group name
     */
    name: string;
    /**
     * If `true`, the card group is required
     */
    required: boolean;
    /**
     * Indicates the size of the cards.
     */
    size: Exclude<CardSize, 'none'>;
    /**
     * Indicates the card group value
     */
    value?: CardGroupValue;
    /**
     * If `true`, the card group has radio or checkbox button on the right-top-side of the card
     */
    withRadioOrCheckbox: boolean;
}
/** The event an `onWpp*` prop of `WppCardGroup` receives: its `detail`, dispatched on the element. */
export interface WppCardGroupCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppCardGroupElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppCardGroup`, this library's `JSX.WppCardGroup` (`docs/api/README.md` §1). */
        interface WppCardGroup extends WppCardGroupOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppCardGroup`); `HTMLWppCardGroupElement` extends it. */
        interface WppCardGroup extends Readonly<WppCardGroupElementProps> {
        }
    }
}
declare global {
    /** What a `WppCardGroup` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppCardGroupElement extends WppElement<Components.WppCardGroup> {
    }
}
export {};
