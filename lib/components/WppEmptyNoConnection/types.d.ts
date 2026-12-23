/**
 * The public types of `wpp-empty-no-connection` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-empty-no-connection`, all optional — published as `JSX.WppEmptyNoConnection`. */
interface WppEmptyNoConnectionOwnProps {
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
 * The component's props: its own props (`JSX.WppEmptyNoConnection`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppEmptyNoConnectionProps extends WppEmptyNoConnectionOwnProps, Omit<WppBaseProps<HTMLWppEmptyNoConnectionElement>, keyof WppEmptyNoConnectionOwnProps> {
}
/** The own props as the element exposes them (`Components.WppEmptyNoConnection`). */
interface WppEmptyNoConnectionElementProps {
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
        /** The props of `WppEmptyNoConnection` (`JSX.WppEmptyNoConnection`, `docs/api/README.md` §1). */
        interface WppEmptyNoConnection extends WppEmptyNoConnectionOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppEmptyNoConnection`); `HTMLWppEmptyNoConnectionElement` extends it. */
        interface WppEmptyNoConnection extends Readonly<WppEmptyNoConnectionElementProps> {
        }
    }
}
declare global {
    /** What a `WppEmptyNoConnection` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppEmptyNoConnectionElement extends WppElement<Components.WppEmptyNoConnection> {
    }
}
export {};
