import type { WppCardProps } from './types.js';
/**
 * WppCard - a surface that groups content under an optional header, with actions at its top right.
 *
 * Three designs, as Figma's three sets: a plain card (`variant`), a clickable one (`interactive`, a
 * button) and a selectable one (`type`: a radio or checkbox card, the control drawn at the top
 * right). The root takes the role, the tab stop and the listeners, and the
 * card's surface is the `div` inside it.
 *
 * The card never changes `checked` itself: `onWppClick` asks for the opposite, and
 * the app (or a card group) sets it.
 *
 * In a `WppCardGroup` (its context), the group's `size`, `withRadioOrCheckbox`, `type`, `checked` and,
 * single, tab stop win over the card's own; a click asks
 * the group first, then emits `wppClick`. A card inside another card is `nested`: not the group's.
 *
 * API: `./types.ts`
 */
export declare const WppCard: import("react").ForwardRefExoticComponent<WppCardProps & import("react").RefAttributes<HTMLWppCardElement>>;
