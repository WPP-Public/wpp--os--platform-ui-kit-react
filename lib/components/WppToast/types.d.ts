/**
 * The public types of `wpp-toast` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, MessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface ButtonState {
    label: string;
    variant: 'primary' | 'secondary' | 'inverted';
    disabled?: boolean;
    loading?: boolean;
    onClick: (index: string) => void;
}
export interface ToastCompleteDetail {
    currentIndex: string;
}
export type ToastIcon = {
    name: string;
    styles?: Record<string, string>;
} | {
    url: string;
    styles?: Record<string, string>;
};
export type ToastLocalesType = {
    close: string;
};
/** The props of `wpp-toast`, all optional — published as `JSX.WppToast`. */
interface WppToastOwnProps {
    /**
     * ARIA attributes for the primary action button (`primaryBtn`) - each key becomes its `aria-*`
     * attribute. The close button has its own name, `locales.close`.
     */
    ariaProps?: AriaProps;
    /**
     * How long the toast shows, in milliseconds, before it slides out and `onWppToastComplete`
     * fires. Counted in whole seconds; `0` keeps it until the close button is pressed. While the
     * pointer rests on a toast with a custom `icon`, the countdown pauses.
     */
    duration?: number;
    /**
     * A bold title above the message. With it, the message turns light grey and the toast grows to
     * two lines.
     */
    header?: string;
    /**
     * Replaces the type's status icon. `{ name: 'wpp-icon-plus' }`: that 16 px icon from this library,
     * loaded the first time a toast names it.
     * `{ url }`: a 24 x 24 px image with 4 px corners on a white tile. `styles` go on the icon's
     * wrapper. With a custom icon, the toast darkens on hover and pauses its countdown.
     */
    icon?: ToastIcon;
    /**
     * An id of your own for this toast, passed back as `currentIndex` in `onWppToastComplete` and to
     * `primaryBtn.onClick`.
     */
    index?: string;
    /**
     * The texts it shows screen readers, for translation, each key optional: `close` names the close
     * button (default `'Remove message'`).
     */
    locales?: Partial<ToastLocalesType>;
    /**
     * How many lines the message may wrap to before it is cut with an ellipsis.
     */
    maxMessageLines?: number;
    /**
     * The message text, white on the dark toast (light grey under a `header`).
     */
    message: string;
    /**
     * Fires 500 ms after the toast starts hiding - its `duration` ran out or the close button was
     * pressed - so the app can remove it. Fires once.
     */
    onWppToastComplete?: (event: WppToastCustomEvent<ToastCompleteDetail>) => void;
    /**
     * A text action button left of the close button: its `label`, `variant`, `disabled` and
     * `loading`, and `onClick`, called with the toast's `index`.
     */
    primaryBtn?: ButtonState;
    /**
     * The status icon and its round tint: `success` green, `warning` orange, `information` grey,
     * `error` red.
     */
    type?: Exclude<MessageTypes, 'brand'>;
    /**
     * `default`: the toast. `chat`: the chat component's own toast - only the message, upper case, in
     * a small pill tinted by `type`, centred 8 px from the top of what holds it.
     */
    variant?: 'default' | 'chat';
    /**
     * The toast's `z-index`, so it sits above the page's other overlays.
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppToast`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppToastProps extends WppToastOwnProps, Omit<WppBaseProps<HTMLWppToastElement>, keyof WppToastOwnProps> {
}
/** The own props as the element exposes them (`Components.WppToast`). */
interface WppToastElementProps {
    /**
     * Contains the `aria-` props of the wpp-action-button.
     */
    ariaProps: AriaProps;
    /**
     * Defines for how long the toast is displayed.
     */
    duration: number;
    /**
     * Defines the toast header.
     */
    header?: string;
    /**
     * If you only provide the ‘name’ key, you should use an icon from the CL (e.g., ‘wpp-icon-user’). Alternatively, if you provide the ‘URL’ key, you can pass an icon using a URL (e.g., ‘https://avatar/1.jpg’)
     */
    icon?: ToastIcon;
    /**
     * Defines the toast index.
     */
    index?: string;
    /**
     * The texts it shows screen readers.
     */
    locales: Partial<ToastLocalesType>;
    /**
     * Defines the toast max message lines, by default it's 3
     */
    maxMessageLines?: number;
    /**
     * Defines the toast text.
     */
    message: string;
    /**
     * Defines the toast primary action button.
     */
    primaryBtn?: ButtonState;
    /**
     * Defines the toast style based on the available types.
     */
    type: Exclude<MessageTypes, 'brand'>;
    /**
     * Defines the toast style variant. This property is primarily intended for internal use in the chat component.
     */
    variant?: 'default' | 'chat';
    /**
     * Defines the z-index of the WppToast.
     */
    zIndex: number;
}
/** The event an `onWpp*` prop of `WppToast` receives: its `detail`, dispatched on the element. */
export interface WppToastCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppToastElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppToast`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppToast extends WppToastOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppToast`); `HTMLWppToastElement` extends it. */
        interface WppToast extends Readonly<WppToastElementProps> {
        }
    }
}
declare global {
    /** What a `WppToast` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppToastElement extends WppElement<Components.WppToast> {
    }
}
export {};
