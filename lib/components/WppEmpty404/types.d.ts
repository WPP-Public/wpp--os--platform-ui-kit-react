/**
 * The public types of `wpp-empty-404` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-empty-404`, all optional — published as `JSX.WppEmpty404`. */
interface WppEmpty404OwnProps {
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
 * The component's props: its own props (`JSX.WppEmpty404`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppEmpty404Props extends WppEmpty404OwnProps, Omit<WppBaseProps<HTMLWppEmpty404Element>, keyof WppEmpty404OwnProps> {
}
/** The own props as the element exposes them (`Components.WppEmpty404`). */
interface WppEmpty404ElementProps {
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
        /** The props of `WppEmpty404` (`JSX.WppEmpty404`, `docs/api/README.md` §1). */
        interface WppEmpty404 extends WppEmpty404OwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppEmpty404`); `HTMLWppEmpty404Element` extends it. */
        interface WppEmpty404 extends Readonly<WppEmpty404ElementProps> {
        }
    }
}
declare global {
    /** What a `WppEmpty404` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppEmpty404Element extends WppElement<Components.WppEmpty404> {
    }
}
export {};
