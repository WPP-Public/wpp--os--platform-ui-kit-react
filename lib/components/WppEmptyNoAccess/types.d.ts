/**
 * The public types of `wpp-empty-no-access` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-empty-no-access`, all optional — published as `JSX.WppEmptyNoAccess`. */
interface WppEmptyNoAccessOwnProps {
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
 * The component's props: its own props (`JSX.WppEmptyNoAccess`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppEmptyNoAccessProps extends WppEmptyNoAccessOwnProps, Omit<WppBaseProps<HTMLWppEmptyNoAccessElement>, keyof WppEmptyNoAccessOwnProps> {
}
/** The own props as the element exposes them (`Components.WppEmptyNoAccess`). */
interface WppEmptyNoAccessElementProps {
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
        /** The props of `WppEmptyNoAccess`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppEmptyNoAccess extends WppEmptyNoAccessOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppEmptyNoAccess`); `HTMLWppEmptyNoAccessElement` extends it. */
        interface WppEmptyNoAccess extends Readonly<WppEmptyNoAccessElementProps> {
        }
    }
}
declare global {
    /** What a `WppEmptyNoAccess` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppEmptyNoAccessElement extends WppElement<Components.WppEmptyNoAccess> {
    }
}
export {};
