/**
 * The public types of `wpp-side-modal` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { SideModalCloseReason } from './consts.js';
export interface SideModalCloseDetails {
    reason: SideModalCloseReason;
}
export interface SideModalFormConfig {
    onSubmit?: (event: Event) => any;
    onReset?: (event: Event) => any;
}
/**
 * These types are created to impose restrictions on the configurations that can be passed
 * to the buttons in the side-modal's action bar.
 * This ensures buttons are created with appropiate data.
 */
export type FirstActionConfig = {
    label: string;
    variant: 'primary' | 'destructive';
    onClick: () => void;
    [key: `data-${string}`]: string;
} & Partial<Omit<Components.WppRegularButton, 'autoFocus' | 'variant' | 'inverted' | 'size'>>;
export type SecondActionConfig = {
    label: string;
    variant: 'secondary' | 'destructive-secondary';
    onClick: () => void;
    [key: `data-${string}`]: string;
} & Partial<Omit<Components.WppRegularButton, 'autoFocus' | 'variant' | 'inverted' | 'size'>>;
export type ThirdActionConfig = {
    label: string;
    variant: 'destructive' | 'primary';
    icon: string;
    onClick: () => void;
    [key: `data-${string}`]: string;
} & Partial<Omit<Components.WppActionButton, 'autoFocus' | 'variant'>>;
export type HeaderActionConfig = {
    icon: string;
    onClick: () => void;
    ariaLabel?: string;
};
export type HeaderActionsConfig = [] | [HeaderActionConfig] | [HeaderActionConfig, HeaderActionConfig] | [HeaderActionConfig, HeaderActionConfig, HeaderActionConfig] | [HeaderActionConfig, HeaderActionConfig, HeaderActionConfig, HeaderActionConfig];
export type ActionConfig = [] | [FirstActionConfig] | [SecondActionConfig] | [ThirdActionConfig] | [FirstActionConfig, SecondActionConfig] | [SecondActionConfig, FirstActionConfig] | [FirstActionConfig, ThirdActionConfig] | [ThirdActionConfig, FirstActionConfig] | [SecondActionConfig, ThirdActionConfig] | [ThirdActionConfig, SecondActionConfig] | [FirstActionConfig, SecondActionConfig, ThirdActionConfig] | [SecondActionConfig, FirstActionConfig, ThirdActionConfig] | [FirstActionConfig, ThirdActionConfig, SecondActionConfig] | [ThirdActionConfig, FirstActionConfig, SecondActionConfig] | [SecondActionConfig, ThirdActionConfig, FirstActionConfig] | [ThirdActionConfig, SecondActionConfig, FirstActionConfig];
export type SideModalLocalesType = {
    closeIconLabel: string;
    backHeaderButtonLabel: string;
};
/** The props of `wpp-side-modal`, all optional — published as `JSX.WppSideModal`. */
interface WppSideModalOwnProps {
    /**
     * The action bar's buttons: at most one `WppRegularButton`
     * with `variant` `primary` or `destructive` and one with `secondary` or `destructive-secondary`
     * (size `m`, on the right, 12 px apart, in the order given), and one `WppActionButton` with an
     * `icon` (an icon tag, `wpp-icon-plus`) on the left. `label` is a button's text; its other keys go
     * to the button. Empty or unset, there is no action bar.
     */
    actionsConfig?: ActionConfig;
    /**
     * The dialog's ARIA attributes, on the root: `role` (default `dialog`), `label` and `labelledby`.
     * Without `label` or `labelledby`, the dialog is named by the text in the `header` slot. A
     * `labelledby` id must be an element of your own page; it is used as given.
     */
    ariaProps?: AriaProps;
    /**
     * Draws the dimmed backdrop behind the panel; while open, focus then stays inside the side modal
     * and the page does not scroll. `false`: only the panel shows, and the page beside it stays usable.
     */
    backdropVisible?: boolean;
    /**
     * Stops a click on the backdrop (or, with `osBarCompatible`, anywhere outside the panel) from
     * asking to close it: no `wppSideModalClose` with reason `outsideClick`.
     */
    disableOutsideClick?: boolean;
    /**
     * Renders the panel as a `<form>` with these `onSubmit` / `onReset` handlers, each given the native
     * event, so a submit button inside it submits the form.
     */
    formConfig?: SideModalFormConfig;
    /**
     * Up to four icon-only secondary buttons in the header, left of the close button, 4 px apart. Each
     * has an `icon` (an icon tag, `wpp-icon-edit`), an `onClick` and an `ariaLabel` - its accessible
     * name: always give one.
     */
    headerActionsConfig?: HeaderActionsConfig;
    /**
     * The close and back buttons' accessible names: `closeIconLabel` (default "Close side modal") and
     * `backHeaderButtonLabel` (default "Back").
     */
    locales?: Partial<SideModalLocalesType>;
    /**
     * Fires when the back button (`withBackButton`) is clicked.
     */
    onWppSideModalBackButtonClick?: (event: WppSideModalCustomEvent<void>) => void;
    /**
     * Fires when the user asks to close it, with the `reason`: the close button (`crossClick`), Escape
     * (`escapePress`) or a click on the backdrop (`outsideClick`). It does not close itself: set `open`
     * to `false` here. Only an outside click with `osBarCompatible` also closes it.
     */
    onWppSideModalClose?: (event: WppSideModalCustomEvent<SideModalCloseDetails>) => void;
    /**
     * Fires when the close animation ends and the side modal is hidden, with the `reason` it was closed
     * for, when there was one. Bubbles.
     */
    onWppSideModalCloseComplete?: (event: WppSideModalCustomEvent<SideModalCloseDetails>) => void;
    /**
     * Fires when the close animation starts, with the `reason`, when there was one. Bubbles.
     */
    onWppSideModalCloseStart?: (event: WppSideModalCustomEvent<SideModalCloseDetails>) => void;
    /**
     * Fires when the open animation ends. Bubbles.
     */
    onWppSideModalOpenComplete?: (event: WppSideModalCustomEvent<void>) => void;
    /**
     * Fires when the open animation starts. Bubbles.
     */
    onWppSideModalOpenStart?: (event: WppSideModalCustomEvent<void>) => void;
    /**
     * Shows the side modal: the panel slides in from the right over 0.2 s and takes focus; on close,
     * focus goes back to what had it. `openModal()` and `closeModal()` on the ref change it too.
     */
    open?: boolean;
    /**
     * Places the side modal below the OS bar (the app's top bar, measured once on mount; 64 px when
     * none is found). A click anywhere outside the panel then also closes it.
     */
    osBarCompatible?: boolean;
    /**
     * The panel's width: `sm` 440 px, `md` 600 px, `lg` 760 px, `xl` 920 px, `2xl` 1080 px. Unset, it is
     * as wide as its content. It always takes the full height.
     * Figma's names: `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    /**
     * Adds a back button before the title, which fires `wppSideModalBackButtonClick`. The header then
     * starts 24 px from the edge instead of 32.
     */
    withBackButton?: boolean;
    /**
     * The stacking order of the whole side modal, backdrop included. Default 920 (`Z_INDEX.SIDE_MODAL`).
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppSideModal`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSideModalProps extends WppSideModalOwnProps, Omit<WppBaseProps<HTMLWppSideModalElement>, keyof WppSideModalOwnProps> {
}
/** The own props as the element exposes them (`Components.WppSideModal`). */
interface WppSideModalElementProps {
    /**
     * Configuration for rendering action buttons.  The `actionsConfig` property is an array that can contain at most 1 of each: - 1 WppRegularButton with variant = "primary" / "destructive" - 1 WppRegularButton with variant = "secondary" / "destructive-secondary" - 1 WppActionButton with variant = "primary" / "destructive". The button also has to have an icon.
     */
    actionsConfig?: ActionConfig;
    /**
     * Contains the modal `aria-` props.  `labelledby` is intentionally not defaulted: a default id may point at no element the attribute can resolve, which leaves the dialog with no accessible name. When you do supply one it must name an element in your own tree scope, and it is used verbatim. Otherwise the name is derived from the `header` slot.
     */
    ariaProps: AriaProps;
    /**
     * If the side modal backdrop is visible.
     */
    backdropVisible: boolean;
    /**
     * If the side modal can be closed by clicking outside of it.
     */
    disableOutsideClick: boolean;
    /**
     * If you pass this prop wrapper of dialog will be rendered as form.
     */
    formConfig?: SideModalFormConfig;
    /**
     * The list of actions that will be added in the header of the side-modal, on the left of the "X" icon. It can have a maximum length of 4 items.
     */
    headerActionsConfig: HeaderActionsConfig;
    /**
     * Defines the component locale types.
     */
    locales: Partial<SideModalLocalesType>;
    /**
     * If the side modal is open.
     */
    open: boolean;
    /**
     * If `true` - the side modal will be rendered below the OS bar.
     */
    osBarCompatible: boolean;
    /**
     * Indicates the side modal size
     */
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    /**
     * If the side modal has back button in the header.
     */
    withBackButton: boolean;
    /**
     * Defines the z-index of the WppSideModal.
     */
    zIndex: number;
}
/** The component's ref methods. */
interface WppSideModalMethods {
    /**
     * Method for closing the modal.
     */
    closeModal(): Promise<void>;
    /**
     * Method for opening the modal.
     */
    openModal(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppSideModal` receives: its `detail`, dispatched on the element. */
export interface WppSideModalCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppSideModalElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSideModal` (`JSX.WppSideModal`, `docs/api/README.md` §1). */
        interface WppSideModal extends WppSideModalOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSideModal`); `HTMLWppSideModalElement` extends it. */
        interface WppSideModal extends Readonly<WppSideModalElementProps>, WppSideModalMethods {
        }
    }
}
declare global {
    /** What a `WppSideModal` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSideModalElement extends WppElement<Components.WppSideModal> {
    }
}
export {};
