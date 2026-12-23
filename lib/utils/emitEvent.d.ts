/**
 * How a component event is dispatched: whether it bubbles, crosses shadow roots and can be cancelled.
 * Each event's flags are in its contract Events table (`docs/api/README.md` §2.3).
 */
export interface EmitOptions {
    bubbles?: boolean;
    composed?: boolean;
    cancelable?: boolean;
}
/**
 * Dispatch a WPP-style component event: a real `CustomEvent` on the component's root element,
 * so apps can listen for it on the element. The `onWpp*` prop is not called here — it is a
 * listener on the root (`useElementRef`), so it runs during this dispatch. Components call this through `rootRef.emit`, which types `name` and `detail`
 * from their `onWpp*` props.
 *
 * Defaults are the common flags — most events': not bubbling, not composed,
 * cancelable (every component event is). Pass only the exceptions the contract lists.
 *
 * Returns the event, so a component can read `defaultPrevented` after its listeners ran.
 */
export declare function emitEvent<D>(el: HTMLElement | null | undefined, name: string, detail: D, options?: EmitOptions): CustomEvent<D>;
