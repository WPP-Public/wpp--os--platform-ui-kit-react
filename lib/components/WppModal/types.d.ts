/**
 * The public types of `wpp-modal` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { ModalCloseReason } from './consts.js';
export interface ModalFormConfig {
    onSubmit?: (event: Event) => any;
    onReset?: (event: Event) => any;
}
export interface ModalCloseDetails {
    reason: ModalCloseReason;
}
export type PrimaryButtonConfig = {
    label: string;
    variant: 'primary' | 'destructive';
    onClick: () => void;
    [key: `data-${string}`]: string;
} & Partial<Omit<Components.WppRegularButton, 'autoFocus' | 'variant' | 'inverted' | 'size'>>;
export type SecondaryButtonConfig = {
    label: string;
    onClick: () => void;
    [key: `data-${string}`]: string;
} & Partial<Omit<Components.WppRegularButton, 'autoFocus' | 'variant' | 'inverted' | 'size'>>;
export interface ModalActionsConfig {
    primaryButtonConfig: PrimaryButtonConfig;
    secondaryButtonConfig?: SecondaryButtonConfig;
}
/** The props of `wpp-modal`, all optional — published as `JSX.WppModal`. */
interface WppModalOwnProps {
    /**
     * The action bar: `secondaryButtonConfig` (optional) as a secondary button, then
     * `primaryButtonConfig` as a `primary` or `destructive` one - both size `s`, 12 px apart, at the
     * right of a bar padded 24 px. Each config's `label` is the button's text, the rest its `WppRegularButton`
     * props; `onClick` gets the browser's click. Without it, there is no action bar.
     */
    actionsConfig?: ModalActionsConfig;
    /**
     * ARIA attributes for the dialog (the root), each key its `aria-*` attribute. Defaults to
     * `{ role: 'dialog' }`; an object you pass replaces it, so keep `role` in it. With neither `label`
     * nor `labelledby`, the text of the `header` slot names the dialog.
     */
    ariaProps?: AriaProps;
    /**
     * A click on the backdrop no longer asks to close the modal: no `wppModalClose` with
     * `outsideClick`. Escape still does.
     */
    disableOutsideClick?: boolean;
    /**
     * Makes the dialog box a `<form>`: `onSubmit` and `onReset` are its submit and reset handlers,
     * given the browser's event, so a submit button inside it submits it.
     */
    formConfig?: ModalFormConfig;
    /**
     * The user asked to close the modal: Escape (`reason: 'escapePress'`) or a backdrop click
     * (`'outsideClick'`, unless `disableOutsideClick`). The modal does not close itself - set `open`
     * to `false`. Does not bubble.
     */
    onWppModalClose?: (event: WppModalCustomEvent<ModalCloseDetails>) => void;
    /**
     * The close fade has ended. `detail.reason` is why the close was asked for; `detail` is empty
     * when `open` was set to `false` with no request.
     */
    onWppModalCloseComplete?: (event: WppModalCustomEvent<ModalCloseDetails>) => void;
    /**
     * The close fade has started; `detail` as for `onWppModalCloseComplete`.
     */
    onWppModalCloseStart?: (event: WppModalCustomEvent<ModalCloseDetails>) => void;
    /**
     * The open fade has ended and the dialog is shown.
     */
    onWppModalOpenComplete?: (event: WppModalCustomEvent<void>) => void;
    /**
     * The open fade has started.
     */
    onWppModalOpenStart?: (event: WppModalCustomEvent<void>) => void;
    /**
     * Shows the modal: the dialog fades in centred over a dimmed backdrop and takes focus. Opening
     * it locks the page's scroll and closing it hands focus back to what had it. `openModal()` and
     * `closeModal()` change it too.
     */
    open?: boolean;
    /**
     * Starts the modal's layer, backdrop included, below the OS bar (its height, measured on mount;
     * 64 px when no bar is found), so the bar stays visible.
     */
    osBarCompatible?: boolean;
    /**
     * `sm`: a 440 px wide dialog. `md`: 600 px. Either is at most 90% of the viewport wide, and at
     * most its height less 120 px tall, the body scrolling beyond that.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md';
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
 * The component's props: its own props (`JSX.WppModal`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppModalProps extends WppModalOwnProps, Omit<WppBaseProps<HTMLWppModalElement>, keyof WppModalOwnProps> {
}
/** The own props as the element exposes them (`Components.WppModal`). */
interface WppModalElementProps {
    /**
     * Configuration for rendering action buttons.  Accepts an object with: - `buttonConfig`: primary WppRegularButton (variant "primary" / "destructive"). - `secondaryButtonConfig` (optional): secondary WppRegularButton.
     */
    actionsConfig?: ModalActionsConfig;
    /**
     * Contains the modal `aria-` props.  `labelledby` is intentionally not defaulted: with neither `label` nor `labelledby`, the dialog is named by the `header` slot's text, set as its `aria-label`, so it needs no id to point at. When you do supply one it must name an element in your own tree scope, and it is used verbatim.
     */
    ariaProps: AriaProps;
    /**
     * If the modal can be closed by clicking outside of it.
     */
    disableOutsideClick: boolean;
    /**
     * If you pass this prop wrapper of dialog will be rendered as form.
     */
    formConfig?: ModalFormConfig;
    /**
     * Indicates is the modal open.
     */
    open: boolean;
    /**
     * If `true` - the modal will be rendered below the OS bar.
     */
    osBarCompatible: boolean;
    /**
     * Indicates the modal size
     */
    size: 'sm' | 'md';
    /**
     * Makes overlay transparent
     */
    withTransparentOverlay: boolean;
    /**
     * Defines the z-index of the WppModal.
     */
    zIndex: number;
}
/** The component's ref methods. */
interface WppModalMethods {
    /**
     * Method for closing the modal.
     */
    closeModal(): Promise<void>;
    /**
     * Method for opening the modal.
     */
    openModal(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppModal` receives: its `detail`, dispatched on the element. */
export interface WppModalCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppModalElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppModal`, this library's `JSX.WppModal` (`docs/api/README.md` §1). */
        interface WppModal extends WppModalOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppModal`); `HTMLWppModalElement` extends it. */
        interface WppModal extends Readonly<WppModalElementProps>, WppModalMethods {
        }
    }
}
declare global {
    /** What a `WppModal` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppModalElement extends WppElement<Components.WppModal> {
    }
}
export {};
