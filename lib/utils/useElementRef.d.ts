import type { HTMLAttributes } from 'react';
import type { EmitOptions } from './emitEvent.js';
/** A contract ref method: always async. */
type RefMethod = (...args: never[]) => Promise<unknown>;
/**
 * A ref to any component element (`ForwardedRef<HTMLWpp<Name>Element>`, `RefObject<…>`), so one
 * helper — and `WppIcon`, which receives every icon's ref — accepts all of them.
 */
export type AnyElementRef = ((instance: never) => unknown) | {
    current: HTMLElement | null;
} | null | undefined;
/** An `onWpp*` prop: a handler of one event, or nothing. */
type EventHandler = ((event: never) => unknown) | null | undefined;
/** A component's `onWpp*` props, by event name (`{ wppChange: onWppChange }`). */
export type EventHandlers = Record<string, EventHandler>;
/** The event an `onWpp*` prop receives — the component's `Wpp<Name>CustomEvent<Detail>`. */
type EventOf<Handler> = NonNullable<Handler> extends (event: infer Event) => unknown ? Event : never;
/** That event's `detail`. */
type DetailOf<Handler> = EventOf<Handler> extends CustomEvent<infer Detail> ? Detail : never;
/**
 * What `useElementRef` returns: a callback ref for the root element (`ref={rootRef}`) that also
 * carries the mounted root as `rootRef.current`, and `rootRef.emit` to dispatch the component's
 * events on it.
 */
export type RootRef<Events extends EventHandlers = EventHandlers> = ((element: HTMLElement | null) => void) & {
    readonly current: HTMLElement | null;
    /**
     * Dispatches event `name` on the root (`emitEvent`); the `onWpp*` listener runs during it. Typed
     * from the component's `onWpp*` props: only an event passed to `useElementRef`, with its `detail`.
     * `options` are the event's flags where the contract's differ from the defaults.
     */
    emit<Name extends keyof Events & string>(name: Name, detail: DetailOf<Events[Name]>, options?: EmitOptions): EventOf<Events[Name]>;
};
/**
 * Points a component's ref at its root DOM element, shaped as a component element
 * (`docs/api/README.md` §2.4): the element itself, plus each own prop as a **read-only**
 * property, each ref method, and `componentOnReady()` — and adds each `onWpp*` prop as a listener
 * of its event on that element (§2.3).
 *
 * Returns a callback ref to put on the root. React calls it whenever the root element is
 * attached, replaced (a root rendered as a different element) or removed — never on a plain
 * re-render — so the consumer's ref always holds the element in the page, and a consumer's
 * callback ref is called only when that element changes.
 *
 * - The getters always return the latest render's values, so pass the props *after* defaults
 *   are applied (`{ disabled, size }`, not the raw props object) — every own prop, even
 *   one whose value is `undefined`, with the same names on every render.
 * - The root must be a neutral element (`div` or `span`), never a native control or semantic element:
 *   an own prop named like one of the element's own properties (`value`, `type`, `size` on
 *   an `<input>`) would hide it, and React writes some of those itself. Such a clash throws in
 *   development and tests, so the component's first test fails (`component-conventions` §3); in
 *   production it is logged and that one property is skipped (the native one wins) rather than
 *   crashing the page.
 * - `events` is every contract event's `onWpp*` prop by event name, even an `undefined` one, with
 *   the same names on every render. Each is a real listener on the root, added when the element is
 *   attached — before any effect of the component can emit — so it runs *during* the dispatch:
 *   `event.currentTarget` (and `this`) is the element, `stopPropagation()` works, and a
 *   bubbling event also reaches an ancestor component's prop of the same name. A new handler on a
 *   re-render is used without re-adding the listener.
 *
 * @example
 * const rootRef = useElementRef(ref, { checked, disabled }, { setFocus }, { wppChange: onWppChange })
 * rootRef.emit('wppChange', { checked: !checked })
 * return <div ref={rootRef} className={clsx('wpp-toggle', …)}>…</div>
 */
export declare function useElementRef<Events extends EventHandlers = Record<never, EventHandler>>(ref: AnyElementRef, props: Record<string, unknown>, methods?: Record<string, RefMethod>, events?: Events): RootRef<Events>;
/**
 * The pass-through props (`...rest`), typed for the neutral root element they are spread onto:
 * `<div ref={rootRef} {...rootAttributes(rest)}>`. Their handlers are typed for
 * `HTMLWpp<Name>Element` — the root once `useElementRef` has shaped it — which TypeScript cannot
 * relate to the root's own element type; this is the one place that says so (`WppBaseProps`).
 */
export declare function rootAttributes<Root extends HTMLElement = HTMLElement>(rest: object): HTMLAttributes<Root>;
export {};
