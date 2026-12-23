/**
 * The public types of `wpp-empty-dataviz` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-empty-dataviz`, all optional — published as `JSX.WppEmptyDataviz`. */
interface WppEmptyDatavizOwnProps {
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
 * The component's props: its own props (`JSX.WppEmptyDataviz`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppEmptyDatavizProps extends WppEmptyDatavizOwnProps, Omit<WppBaseProps<HTMLWppEmptyDatavizElement>, keyof WppEmptyDatavizOwnProps> {
}
/** The own props as the element exposes them (`Components.WppEmptyDataviz`). */
interface WppEmptyDatavizElementProps {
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
        /** The props of `WppEmptyDataviz`, this library's `JSX.WppEmptyDataviz` (`docs/api/README.md` §1). */
        interface WppEmptyDataviz extends WppEmptyDatavizOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppEmptyDataviz`); `HTMLWppEmptyDatavizElement` extends it. */
        interface WppEmptyDataviz extends Readonly<WppEmptyDatavizElementProps> {
        }
    }
}
declare global {
    /** What a `WppEmptyDataviz` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppEmptyDatavizElement extends WppElement<Components.WppEmptyDataviz> {
    }
}
export {};
