/**
 * The public types of `wpp-chat-alert` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type ChatAlertType = 'error' | 'warning' | 'info' | 'success';
export interface ChatAlertLocales {
    closeLabel: string;
}
/** The props of `wpp-chat-alert`, all optional — published as `JSX.WppChatAlert`. */
interface WppChatAlertOwnProps {
    /**
     * Shows the close icon: a 20 px cross at the end of the row (`--wpp-color-foreground-tertiary`), focusable, which fires
     * `wppClose` on a click, Enter or Space. The alert does not hide itself - remove it in your
     * `onWppClose` handler. `false`: no close icon.
     */
    closable?: boolean;
    /**
     * A short hint (`body-xs-base`, `--wpp-color-foreground-primary`) at the end of the row, 4 px before the close icon - a
     * size limit, for one. Not shown when unset.
     */
    description?: string;
    /**
     * The component's texts: `closeLabel` is the close icon's accessible name (default `'Dismiss'`).
     * A key you leave out keeps its default.
     */
    locales?: Partial<ChatAlertLocales>;
    /**
     * The main text (`body-sm-base`, `--wpp-color-foreground-primary`), filling the row between the status icon and
     * the end. One line draws a 32 px row; a longer message wraps, the icons staying beside its first line.
     */
    message?: string;
    /**
     * Fires when the close icon is clicked, or Enter or Space is pressed on it; `detail` is empty.
     * It bubbles.
     */
    onWppClose?: (event: WppChatAlertCustomEvent<void>) => void;
    /**
     * The intent: it sets the background and the status icon. `error`: `--wpp-color-background-negative-subtlest`
     * background, error icon in `--wpp-color-foreground-negative`. `warning`: `--wpp-color-background-warning-subtlest`,
     * warning icon in `--wpp-color-foreground-warning`. `info`: `--wpp-color-background-secondary`, info icon in
     * `--wpp-color-foreground-tertiary`. `success`: `--wpp-color-background-positive-subtlest`, success icon in
     * `--wpp-color-foreground-positive`.
     */
    type?: ChatAlertType;
}
/**
 * The component's props: its own props (`JSX.WppChatAlert`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppChatAlertProps extends WppChatAlertOwnProps, Omit<WppBaseProps<HTMLWppChatAlertElement>, keyof WppChatAlertOwnProps> {
}
/** The own props as the element exposes them (`Components.WppChatAlert`). */
interface WppChatAlertElementProps {
    /**
     * Whether the alert can be dismissed.
     */
    closable: boolean;
    /**
     * Optional secondary text shown inline as a trailing hint on the same row as the message (for example a size limit). Leave unset for a single message.
     */
    description: string;
    /**
     * Localisation strings.
     */
    locales: Partial<ChatAlertLocales>;
    /**
     * Main message text.
     */
    message: string;
    /**
     * Alert intent, controls the colour scheme and status icon.
     */
    type: ChatAlertType;
}
/** The event an `onWpp*` prop of `WppChatAlert` receives: its `detail`, dispatched on the element. */
export interface WppChatAlertCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppChatAlertElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppChatAlert` (`docs/api/README.md` §1). */
        interface WppChatAlert extends WppChatAlertOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppChatAlert`); `HTMLWppChatAlertElement` extends it. */
        interface WppChatAlert extends Readonly<WppChatAlertElementProps> {
        }
    }
}
declare global {
    /** What a `WppChatAlert` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppChatAlertElement extends WppElement<Components.WppChatAlert> {
    }
}
export {};
