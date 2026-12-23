import type { WppAccordionProps } from './types.js';
/**
 * WppAccordion - a section with a header button that shows and hides its content.
 *
 * The header is a native `<button>` with `aria-expanded` and `aria-controls`; the content is a
 * `region` labelled by it, `inert` and hidden from assistive technology while collapsed. The
 * content opens by animating `max-height` to its measured height (500 ms plus 15 ms per 100 px;
 * closing takes 1/2.5 of that), keeps `overflow: hidden` until it has opened, and a title too long
 * for the row gets a tooltip with its full text.
 *
 * - Enter and Space are the native button's own activation, with no key handler of its own; keys
 *   pressed in the content never reach the button.
 * - Without `ariaProps.controls` / `labelledby` the ids are unique per accordion (`useId`), so two
 *   accordions on a page never share an id.
 * - Animations are off under `prefers-reduced-motion`.
 *
 * API: `./types.ts`.
 */
export declare const WppAccordion: import("react").ForwardRefExoticComponent<WppAccordionProps & import("react").RefAttributes<HTMLWppAccordionElement>>;
