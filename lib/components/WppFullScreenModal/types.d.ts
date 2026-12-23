/**
 * The public types of `wpp-full-screen-modal` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { ModalActionsConfig } from '../WppModal/types.js';
import type { FullScreenModalCloseReason } from './consts.js';
export interface FullScreenModalFormConfig {
    onSubmit?: (event: Event) => any;
    onReset?: (event: Event) => any;
}
export interface FullScreenModalCloseDetails {
    reason: FullScreenModalCloseReason;
}
export type FullScreenModalLocalesType = {
    closeIconLabel: string;
};
/** The props of `wpp-full-screen-modal`, all optional — published as `JSX.WppFullScreenModal`. */
interface WppFullScreenModalOwnProps {
    /**
     * The action bar: `secondaryButtonConfig` (optional) as a secondary button, then
     * `primaryButtonConfig` as a `primary` or `destructive` one - both size `m`, 12 px apart, at the
     * right of a bar padded 32 px. Each config's `label` is the button's text, the rest its `WppRegularButton`
     * props; `onClick` gets the browser's click. Without it, there is no action bar.
     */
    actionsConfig?: ModalActionsConfig;
    /**
     * ARIA attributes for the dialog (the root), each key its `aria-*` attribute. Defaults to
     * `{ role: 'dialog' }`. With neither `label` nor `labelledby`, the text of the `header` slot names
     * the dialog; `labelledby` names an element of your own, used as it is (the header slot's box takes no id from it).
     */
    ariaProps?: AriaProps;
    /**
     * A click on the backdrop no longer asks to close the modal: no `wppFullScreenModalClose` with
     * `outsideClick`. Escape and the close button still do.
     */
    disableOutsideClick?: boolean;
    /**
     * Makes the dialog box a `<form>`: `onSubmit` and `onReset` are its submit and reset handlers,
     * given the browser's event, so a submit button inside it submits it.
     */
    formConfig?: FullScreenModalFormConfig;
    /**
     * The close button's accessible name, `closeIconLabel` - 'Close full screen modal' unless set.
     * Pass it translated.
     */
    locales?: Partial<FullScreenModalLocalesType>;
    /**
     * The user asked to close the modal: Escape or the close button (`reason: 'escapePress'` for both)
     * or a backdrop click (`'outsideClick'`, unless `disableOutsideClick`). The modal
     * does not close itself - set `open` to `false`. Does not bubble.
     */
    onWppFullScreenModalClose?: (event: WppFullScreenModalCustomEvent<FullScreenModalCloseDetails>) => void;
    /**
     * The close fade has ended. `detail.reason` is why the close was asked for; `detail` is empty
     * when `open` was set to `false` with no request.
     */
    onWppFullScreenModalCloseComplete?: (event: WppFullScreenModalCustomEvent<FullScreenModalCloseDetails>) => void;
    /**
     * The close fade has started; `detail` as for `onWppFullScreenModalCloseComplete`.
     */
    onWppFullScreenModalCloseStart?: (event: WppFullScreenModalCustomEvent<FullScreenModalCloseDetails>) => void;
    /**
     * The open fade has ended and the dialog is shown.
     */
    onWppFullScreenModalOpenComplete?: (event: WppFullScreenModalCustomEvent<void>) => void;
    /**
     * The open fade has started.
     */
    onWppFullScreenModalOpenStart?: (event: WppFullScreenModalCustomEvent<void>) => void;
    /**
     * Shows the modal: the dialog fades in over a dimmed backdrop and takes focus - 90% of the layer
     * tall, and as wide as Figma's page grid: 54 px from each side from 1920 px wide, 38 px from 1440,
     * 36 px from 1366, 28 px below. Opening it locks the page's scroll and closing it hands focus back
     * to what had it. `openFullScreenModal()` and `closeFullScreenModal()` change it too.
     */
    open?: boolean;
    /**
     * Starts the modal's layer, backdrop included, below the OS bar (its height, measured on mount;
     * 64 px when no bar is found), so the bar stays visible.
     */
    osBarCompatible?: boolean;
    /**
     * Makes the backdrop invisible. It still covers the page, so a click on it still asks to close.
     */
    withTransparentOverlay?: boolean;
    /**
     * The modal's `z-index` on the page: 930 (`Z_INDEX.MODAL`) unless set.
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppFullScreenModal`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppFullScreenModalProps extends WppFullScreenModalOwnProps, Omit<WppBaseProps<HTMLWppFullScreenModalElement>, keyof WppFullScreenModalOwnProps> {
}
/** The own props as the element exposes them (`Components.WppFullScreenModal`). */
interface WppFullScreenModalElementProps {
    /**
     * Configuration for rendering action buttons.  Accepts an object with: - `buttonConfig`: primary WppRegularButton (variant "primary" / "destructive"). - `secondaryButtonConfig` (optional): secondary WppRegularButton.
     */
    actionsConfig?: ModalActionsConfig;
    /**
     * Contains the modal `aria-` props.  `labelledby` is not defaulted: when you supply one it names an element of your own and is used verbatim. Otherwise the name is derived from the `header` slot.
     */
    ariaProps: AriaProps;
    /**
     * If the modal can be closed by clicking outside of it.
     */
    disableOutsideClick: boolean;
    /**
     * If you pass this prop wrapper of dialog will be rendered as form.
     */
    formConfig?: FullScreenModalFormConfig;
    /**
     * Indicates locales for the full screen modal.
     */
    locales: Partial<FullScreenModalLocalesType>;
    /**
     * Indicates is the modal open.
     */
    open: boolean;
    /**
     * If `true` - the full-screen modal will be rendered below the OS bar.
     */
    osBarCompatible: boolean;
    /**
     * Makes overlay transparent
     */
    withTransparentOverlay: boolean;
    /**
     * Defines the z-index of the WppFullScreenModal.
     */
    zIndex: number;
}
/** The component's ref methods. */
interface WppFullScreenModalMethods {
    /**
     * Method for closing the full screen modal.
     */
    closeFullScreenModal(): Promise<void>;
    /**
     * Method for opening the full screen modal.
     */
    openFullScreenModal(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppFullScreenModal` receives: its `detail`, dispatched on the element. */
export interface WppFullScreenModalCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppFullScreenModalElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppFullScreenModal` (`JSX.WppFullScreenModal`, `docs/api/README.md` §1). */
        interface WppFullScreenModal extends WppFullScreenModalOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppFullScreenModal`); `HTMLWppFullScreenModalElement` extends it. */
        interface WppFullScreenModal extends Readonly<WppFullScreenModalElementProps>, WppFullScreenModalMethods {
        }
    }
}
declare global {
    /** What a `WppFullScreenModal` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppFullScreenModalElement extends WppElement<Components.WppFullScreenModal> {
    }
}
export {};
