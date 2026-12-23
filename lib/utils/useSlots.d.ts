import { type HTMLAttributes, type ReactElement, type ReactNode } from 'react';
/**
 * The default slot's name, as the DOM names it: an unnamed `<slot>`, which takes every child with
 * no `slot` attribute (or `slot=""`) and all text. List it in `useSlots` when the component
 * has a default slot (its docs list one).
 */
export declare const DEFAULT_SLOT = "";
/** How a slot renders: bare, or — with `box` — in a box the component styles. */
export interface SlotOptions extends HTMLAttributes<HTMLElement> {
    /** Shown when nothing is assigned to the slot. */
    fallback?: ReactNode;
    /**
     * Render the slot in a box the component styles — a `div` with a class. Use `'span'` where only
     * phrasing content is allowed (inside a `button`). Without it the slot is bare: an element with
     * `display: contents`, so the children lay out as if it were not there.
     */
    box?: 'div' | 'span';
}
/**
 * A new object on every render: an effect depends on what it reads from it
 * (`slots.isEmpty('icon-start')`), never on `slots` itself, or it reruns on every render.
 */
export interface Slots<Name extends string> {
    /**
     * The slot's children, in order, inside its wrapper — classed `wpp-<tag>__<name>`
     * (`wpp-<tag>__default` for the default slot), then `options.className`. A parent's styling of
     * its slotted children is `.<wrapper class> > *` in
     * `@layer wpp-slotted` (`docs/api/README.md` §2.8).
     */
    render(name?: Name, options?: SlotOptions): ReactElement;
    /**
     * Whether the slot is empty: whitespace-only text does not count. For the default slot it counts
     * every child the check
     * named no slot for — a child in a slot the component lacks too — and, in `counting`, the
     * named slots `options.counting` lists.
     */
    isEmpty(name?: Name, options?: {
        counting?: Name[];
    }): boolean;
    /** The slot's wrapper element, once rendered — for effects and handlers, never during render. */
    wrapper(name?: Name): HTMLElement | null;
    /**
     * The slot's first element (a menu's or tooltip's trigger). `null` when the slot is empty; never its fallback.
     */
    element(name?: Name): Element | null;
}
/**
 * Slots for a component built without Shadow DOM: sorts `children` into the slots `names`
 * declares, as a browser assigns children to `<slot>`s, and renders each where the component
 * calls `render`. App code writes slots as attributes (`<WppIconAdd slot="icon-start" />`); each child keeps its `slot` attribute in the page.
 *
 * - **Assignment:** a child goes to the slot its `slot` prop names; one without (or `slot=""`)
 *   and all text go to the default slot. Arrays and fragments are opened; `null`, `false` and
 *   `''` render nothing. Several children per slot keep their order.
 * - **Not shown:** a child naming a slot the component does not declare — or any unslotted
 *   child, when it declares no default slot — is not rendered, as the browser showed it nowhere.
 *   Development builds warn about it once per page for each component and slot name.
 * - **Fallback** shows while nothing is assigned (`options.fallback`).
 *
 * `tag` is the component's tag (`'wpp-action-button'`), for the wrapper classes and the warnings;
 * `names` are its slots, as its docs list them, `DEFAULT_SLOT` for its default slot.
 *
 * @example
 * const slots = useSlots('wpp-action-button', children, [DEFAULT_SLOT, 'icon-start', 'icon-end'])
 * slots.render('icon-start', { box: 'div', className: styles.iconStart })
 * slots.render()
 * slots.isEmpty('icon-start')
 */
export declare function useSlots<const Name extends string>(tag: string, children: ReactNode, names: readonly Name[]): Slots<Name>;
