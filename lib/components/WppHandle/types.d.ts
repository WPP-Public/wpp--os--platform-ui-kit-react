/**
 * The public types of `wpp-handle` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type CustomHandleType = 'source' | 'target';
/** The props of `wpp-handle`, all optional — published as `JSX.WppHandle`. */
interface WppHandleOwnProps {
    /**
     * Whether a connection ends at the handle. Unconnected: a `foreground/quaternary` dot with a soft
     * shadow, `foreground/tertiary` on hover and keyboard focus. Connected: a `foreground/brand` dot with
     * no shadow, `foreground/state/brand-hover` on hover and keyboard focus.
     * @default false
     */
    connected?: boolean;
    /**
     * `target`: an input, on the node's left edge. `source`: an output, on its right edge. React Flow's
     * `Handle` places it there; the dot looks the same either way.
     */
    type: CustomHandleType;
}
/**
 * The component's props: its own props (`JSX.WppHandle`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppHandleProps extends WppHandleOwnProps, Omit<WppBaseProps<HTMLWppHandleElement>, keyof WppHandleOwnProps> {
}
/** The own props as the element exposes them (`Components.WppHandle`). */
interface WppHandleElementProps {
    /**
     * Whether a connection ends at the handle.
     */
    connected: boolean;
    /**
     * `target`: an input, on the node's left edge. `source`: an output, on its right edge.
     */
    type: CustomHandleType;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppHandle`, this library's `JSX.WppHandle` (`docs/api/README.md` §1). */
        interface WppHandle extends WppHandleOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppHandle`); `HTMLWppHandleElement` extends it. */
        interface WppHandle extends Readonly<WppHandleElementProps> {
        }
    }
}
declare global {
    /** What a `WppHandle` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppHandleElement extends WppElement<Components.WppHandle> {
    }
}
export {};
