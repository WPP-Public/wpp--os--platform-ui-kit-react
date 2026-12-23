/**
 * The public types of `wpp-card` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type CardValue = string | number;
export type CardType = 'multiple' | 'single';
export type CardSize = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type CardTabElements = 'card' | 'icon';
export interface CardChangeEventDetail {
    value: CardValue;
    checked: boolean;
}
export interface CardState {
    hover: boolean;
    active: boolean;
}
/** The props of `wpp-card`, all optional — published as `JSX.WppCard`. */
interface WppCardOwnProps {
    /**
     * ARIA attributes for the card's root, each key its `aria-*` attribute. `role` replaces the role
     * the card picks (radio, checkbox or button) and `tabIndex` its tab stop.
     */
    ariaProps?: AriaProps;
    /**
     * A CSS `background` value (a colour, an image, a gradient) for the card's surface, drawn over
     * the colour its variant gives it.
     */
    background?: string;
    /**
     * Selects the card: with `type`, a 2 px `--wpp-color-border-brand` border and a filled radio or
     * checkbox. The card never changes it itself - set it from `onWppClick`'s `detail.checked`.
     */
    checked?: boolean;
    /**
     * With `type`: the idle or checked look with the whole card faded to 40% (`--wpp-opacity-40`) and a
     * disabled control. Any card then ignores clicks and keys and leaves the tab order.
     */
    disabled?: boolean;
    /**
     * Makes the card a button: a pointer cursor, a shadow that deepens on hover and on press, and
     * `onWppClick` on a click, Enter or Space. A card with a `type` keeps its selectable look.
     */
    interactive?: boolean;
    /**
     * Given to the radio or checkbox a selectable card draws, to identify it in your own code. Not
     * its accessible name.
     */
    name?: string;
    /**
     * Fires when the card itself loses focus; `detail` is the browser's `blur` event.
     */
    onWppBlur?: (event: WppCardCustomEvent<FocusEvent>) => void;
    /**
     * Fires on a click, Enter or Space on an interactive or selectable card - not while disabled,
     * nor for a click in the `actions` slot. `detail.checked` is the opposite of `checked`,
     * `detail.value` the card's `value`.
     */
    onWppClick?: (event: WppCardCustomEvent<CardChangeEventDetail>) => void;
    /**
     * Fires when the card itself receives focus; `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppCardCustomEvent<FocusEvent>) => void;
    /**
     * The padding around the content (top, sides, bottom), the content directly below the header: `sm`
     * 8 / 12 / 12 px, `md` 12 / 16 / 16 px, `lg` 20 / 24 / 24 px, `xl` 24 / 32 / 32 px, `2xl`
     * 32 / 40 / 40 px. `none`: no padding.
     * Figma's names: `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: CardSize;
    /**
     * Makes the card selectable: `single` a radio card, `multiple` a checkbox card - a white card
     * with a 1 px `--wpp-color-border-primary` border and its control at the top right. A lone `single`
     * card is not in the tab order: a card group gives it its tab stop.
     */
    type?: CardType;
    /**
     * The value `onWppClick` reports in `detail.value`.
     */
    value?: CardValue;
    /**
     * `primary`: a white card with a small shadow. `secondary`: a `--wpp-color-background-page`
     * card with no shadow, for a card on a card. Interactive and selectable cards are white whatever the
     * variant.
     */
    variant?: 'primary' | 'secondary';
}
/** Internal props: on the element, never in `JSX.WppCard` — for this library's own components to pass. */
interface WppCardInternalProps {
    /**
     * Used be remove tab navigation from the card in case when the component has WppRadio inside.
     */
    index?: number;
    /**
     * If `true`, it means that the card is nested inside another card, and clicking it will prevent the value from card-group to change.
     */
    nested?: boolean;
    /**
     * If `true`, the card group has radio or checkbox button on the right-top-side of the card
     */
    withRadioOrCheckbox?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppCard`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppCardProps extends WppCardOwnProps, WppCardInternalProps, Omit<WppBaseProps<HTMLWppCardElement>, keyof WppCardOwnProps | keyof WppCardInternalProps> {
}
/** The own props as the element exposes them (`Components.WppCard`). */
interface WppCardElementProps {
    /**
     * Contains the card `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Accepts CSS background property values to control the component's background appearance. This can include colors, images, gradients, and positioning parameters.
     */
    background?: string;
    /**
     * If `true`, the card is checked
     */
    checked: boolean;
    /**
     * If `true`, the card is disabled
     */
    disabled: boolean;
    /**
     * Used be remove tab navigation from the card in case when the component has WppRadio inside.
     */
    index: number;
    /**
     * If `true`, then on hover and on pressed card appropriate styles will be applied
     */
    interactive: boolean;
    /**
     * Indicates the name of the card
     */
    name?: string;
    /**
     * If `true`, it means that the card is nested inside another card, and clicking it will prevent the value from card-group to change.
     */
    nested: boolean;
    /**
     * Indicates the size of the card. Use `none` to render the card without any padding.
     */
    size: CardSize;
    /**
     * Indicates the type of the card
     */
    type?: CardType;
    /**
     * Indicates the value of the card
     */
    value?: CardValue;
    /**
     * Indicates the variant of the card.
     */
    variant: 'primary' | 'secondary';
    /**
     * If `true`, the card group has radio or checkbox button on the right-top-side of the card
     */
    withRadioOrCheckbox: boolean;
}
/** The component's ref methods. */
interface WppCardMethods {
    /**
     * Method that sets focus on the card element.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppCard` receives: its `detail`, dispatched on the element. */
export interface WppCardCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppCardElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppCard` (`docs/api/README.md` §1). */
        interface WppCard extends WppCardOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppCard`); `HTMLWppCardElement` extends it. */
        interface WppCard extends Readonly<WppCardElementProps>, WppCardMethods {
        }
    }
}
declare global {
    /** What a `WppCard` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppCardElement extends WppElement<Components.WppCard> {
    }
}
export {};
