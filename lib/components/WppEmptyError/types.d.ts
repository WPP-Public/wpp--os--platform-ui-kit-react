/**
 * The public types of `wpp-empty-error` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-empty-error`, all optional — published as `JSX.WppEmptyError`. */
interface WppEmptyErrorOwnProps {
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
 * The component's props: its own props (`JSX.WppEmptyError`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppEmptyErrorProps extends WppEmptyErrorOwnProps, Omit<WppBaseProps<HTMLWppEmptyErrorElement>, keyof WppEmptyErrorOwnProps> {
}
/** The own props as the element exposes them (`Components.WppEmptyError`). */
interface WppEmptyErrorElementProps {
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
        /** The props of `WppEmptyError` (`JSX.WppEmptyError`, `docs/api/README.md` §1). */
        interface WppEmptyError extends WppEmptyErrorOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppEmptyError`); `HTMLWppEmptyErrorElement` extends it. */
        interface WppEmptyError extends Readonly<WppEmptyErrorElementProps> {
        }
    }
}
declare global {
    /** What a `WppEmptyError` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppEmptyErrorElement extends WppElement<Components.WppEmptyError> {
    }
}
export {};
