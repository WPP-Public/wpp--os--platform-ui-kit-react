/**
 * The public types of `wpp-backdrop` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-backdrop`, all optional — published as `JSX.WppBackdrop`. */
interface WppBackdropOwnProps {
    /**
     * When `true`, the overlay fades in and blocks pointer interaction with the content beneath
     * it. When `false`, it fades out over 200 ms and then hides completely.
     */
    isVisible?: boolean;
    /**
     * Called when the user clicks the overlay backdrop. Use it to close the modal or panel it
     * belongs to.
     */
    onWppClick?: (event: WppBackdropCustomEvent<void>) => void;
    /**
     * The CSS `z-index` of the overlay `div`. Defaults to `Z_INDEX.BACKDROP` (910), which places
     * it below modals (930) and side-modals (920) but above the OS bar (900).
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppBackdrop`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppBackdropProps extends WppBackdropOwnProps, Omit<WppBaseProps<HTMLWppBackdropElement>, keyof WppBackdropOwnProps> {
}
/** The own props as the element exposes them (`Components.WppBackdrop`). */
interface WppBackdropElementProps {
    /**
     * Controls the visibility of the overlay.
     */
    isVisible: boolean;
    /**
     * Defines the z-index of the WppBackdrop.
     */
    zIndex: number;
}
/** The event an `onWpp*` prop of `WppBackdrop` receives: its `detail`, dispatched on the element. */
export interface WppBackdropCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppBackdropElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppBackdrop` (`docs/api/README.md` §1). */
        interface WppBackdrop extends WppBackdropOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppBackdrop`); `HTMLWppBackdropElement` extends it. */
        interface WppBackdrop extends Readonly<WppBackdropElementProps> {
        }
    }
}
declare global {
    /** What a `WppBackdrop` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppBackdropElement extends WppElement<Components.WppBackdrop> {
    }
}
export {};
