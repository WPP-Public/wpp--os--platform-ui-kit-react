/**
 * The public types of `wpp-divider` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-divider`, all optional — published as `JSX.WppDivider`. */
interface WppDividerOwnProps {
    /**
     * When `true`, the divider is a 2 px line in a darker colour, and on hover the cursor signals that
     * it is draggable (`row-resize`, or `col-resize` when vertical). The look only — no drag resize
     * behaviour is built.
     */
    resizable?: boolean;
    /**
     * When `true`, renders the divider as a vertical line. When `false` (the default), renders it
     * as a horizontal line spanning the full width of its container.
     */
    vertical?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppDivider`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppDividerProps extends WppDividerOwnProps, Omit<WppBaseProps<HTMLWppDividerElement>, keyof WppDividerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppDivider`). */
interface WppDividerElementProps {
    /**
     * If true, the divider will be interactive and can be dragged to resize. Defaults to false.
     */
    resizable: boolean;
    /**
     * If true, the divider will be vertical. Defaults to false.
     */
    vertical: boolean;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppDivider`, this library's `JSX.WppDivider` (`docs/api/README.md` §1). */
        interface WppDivider extends WppDividerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppDivider`); `HTMLWppDividerElement` extends it. */
        interface WppDivider extends Readonly<WppDividerElementProps> {
        }
    }
}
declare global {
    /** What a `WppDivider` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppDividerElement extends WppElement<Components.WppDivider> {
    }
}
export {};
