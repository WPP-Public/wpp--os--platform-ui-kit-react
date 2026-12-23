/**
 * The public types of `wpp-empty-table` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-empty-table`, all optional — published as `JSX.WppEmptyTable`. */
interface WppEmptyTableOwnProps {
    /**
     * Defines the image height and changes its default size. If you use `height` only, the image width will not be affected.
     */
    height?: number;
    /**
     * Defines the image width and changes its default size. If you use `width` only, the image width and height will be the same.
     */
    width?: number;
}
/**
 * The component's props: its own props (`JSX.WppEmptyTable`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppEmptyTableProps extends WppEmptyTableOwnProps, Omit<WppBaseProps<HTMLWppEmptyTableElement>, keyof WppEmptyTableOwnProps> {
}
/** The own props as the element exposes them (`Components.WppEmptyTable`). */
interface WppEmptyTableElementProps {
    /**
     * Defines the image height and changes its default size. If you use `height` only, the image width will not be affected.
     */
    height?: number;
    /**
     * Defines the image width and changes its default size. If you use `width` only, the image width and height will be the same.
     */
    width?: number;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppEmptyTable` (`JSX.WppEmptyTable`, `docs/api/README.md` §1). */
        interface WppEmptyTable extends WppEmptyTableOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppEmptyTable`); `HTMLWppEmptyTableElement` extends it. */
        interface WppEmptyTable extends Readonly<WppEmptyTableElementProps> {
        }
    }
}
declare global {
    /** What a `WppEmptyTable` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppEmptyTableElement extends WppElement<Components.WppEmptyTable> {
    }
}
export {};
