/**
 * The public types of `wpp-toast-container` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { ButtonState, ToastIcon, ToastLocalesType } from '../WppToast/types.js';
export interface ToastState {
    message: string;
    type?: 'warning' | 'error' | 'information' | 'success';
    header?: string;
    duration?: number;
    icon?: ToastIcon;
    maxMessageLines?: number;
    primaryBtn?: ButtonState;
    secondaryBtn?: ButtonState;
}
/** The props of `wpp-toast-container`, all optional — published as `JSX.WppToastContainer`. */
interface WppToastContainerOwnProps {
    /**
     * The texts its toasts show screen readers, for translation, each key optional: `close` names each
     * toast's close button (default `'Remove message'`), as
     * `WppToast`'s own `locales`, for the toasts `addToast` shows.
     */
    locales?: Partial<ToastLocalesType>;
    /**
     * How many toasts show at once (4 by default). A toast added while that many show waits in a
     * queue, first in first out, and shows once one leaves.
     */
    maxToastsToDisplay?: number;
    /**
     * The least time between two toasts appearing, in ms (200 by default): toasts added together, or
     * waiting in the queue, show one after another this far apart. 0 or less shows each as soon as
     * there is room.
     */
    staggerInterval?: number;
    /**
     * The stack's `z-index` (`Z_INDEX.TOAST`, 1050, by default), above the page's dialogs and menus.
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppToastContainer`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppToastContainerProps extends WppToastContainerOwnProps, Omit<WppBaseProps<HTMLWppToastContainerElement>, keyof WppToastContainerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppToastContainer`). */
interface WppToastContainerElementProps {
    /**
     * The texts its toasts show screen readers.
     */
    locales: Partial<ToastLocalesType>;
    /**
     * Defines the maximum number of toasts to display at once.
     */
    maxToastsToDisplay: number;
    /**
     * Minimum delay (ms) between two successive toasts becoming visible. When toasts are added in rapid succession (or promoted from the queue back-to-back), this prevents them from entering and exiting in batched "waves" — instead each toast appears on its own timeline, creating a continuous, smooth flow. Set to 0 to disable staggering (toasts appear immediately as slots open up).
     */
    staggerInterval: number;
    /**
     * Defines the z-index of the WppToastContainer.
     */
    zIndex: number;
}
/** The component's ref methods. */
interface WppToastContainerMethods {
    /**
     * Method for adding toasts to `toast-container`.
     */
    addToast(data: ToastState): Promise<string>;
    /**
     * Method for hiding toasts from `toast-container`.
     */
    hideToast(id: string): Promise<void>;
    /**
     * Method for updating toast from `toast-container`.
     */
    updateToast(id: string, updatedData: Partial<Omit<ToastState, 'duration'>>): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppToastContainer` (`JSX.WppToastContainer`, `docs/api/README.md` §1). */
        interface WppToastContainer extends WppToastContainerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppToastContainer`); `HTMLWppToastContainerElement` extends it. */
        interface WppToastContainer extends Readonly<WppToastContainerElementProps>, WppToastContainerMethods {
        }
    }
}
declare global {
    /** What a `WppToastContainer` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppToastContainerElement extends WppElement<Components.WppToastContainer> {
    }
}
export {};
