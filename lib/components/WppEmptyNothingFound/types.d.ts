/**
 * The public types of `wpp-empty-nothing-found` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-empty-nothing-found`, all optional — published as `JSX.WppEmptyNothingFound`. */
interface WppEmptyNothingFoundOwnProps {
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
 * The component's props: its own props (`JSX.WppEmptyNothingFound`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppEmptyNothingFoundProps extends WppEmptyNothingFoundOwnProps, Omit<WppBaseProps<HTMLWppEmptyNothingFoundElement>, keyof WppEmptyNothingFoundOwnProps> {
}
/** The own props as the element exposes them (`Components.WppEmptyNothingFound`). */
interface WppEmptyNothingFoundElementProps {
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
        /** The props of `WppEmptyNothingFound`, this library's `JSX.WppEmptyNothingFound` (`docs/api/README.md` §1). */
        interface WppEmptyNothingFound extends WppEmptyNothingFoundOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppEmptyNothingFound`); `HTMLWppEmptyNothingFoundElement` extends it. */
        interface WppEmptyNothingFound extends Readonly<WppEmptyNothingFoundElementProps> {
        }
    }
}
declare global {
    /** What a `WppEmptyNothingFound` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppEmptyNothingFoundElement extends WppElement<Components.WppEmptyNothingFound> {
    }
}
export {};
