/**
 * The public types of `wpp-canvas-modal` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { CanvasModalCloseReason } from './consts.js';
export interface CanvasModalCloseDetails {
    reason: CanvasModalCloseReason;
}
export interface CanvasModalResizeDetails {
    width: number;
}
/**
 * Base configuration shared by both action buttons.
 * The `variant`, `size` and `inverted` props are managed internally and therefore excluded.
 */
type BaseActionConfig = {
    label: string;
    onClick: () => void;
    [key: `data-${string}`]: string;
} & Partial<Omit<Components.WppRegularButton, 'autoFocus' | 'variant' | 'inverted' | 'size'>>;
/**
 * Configuration for the left (secondary) action button.
 */
export type SecondaryActionConfig = BaseActionConfig;
/**
 * Configuration for the right (primary) action button.
 */
export type PrimaryActionConfig = BaseActionConfig;
/**
 * The side panel always renders exactly 2 buttons in the actions section:
 * a secondary button on the left and a primary button on the right.
 */
export type CanvasModalActionsConfig = [SecondaryActionConfig, PrimaryActionConfig];
export type CanvasModalLocalesType = {
    closeIconLabel: string;
    resizeHandleLabel: string;
};
export type CanvasModalAriaProps = Pick<AriaProps, 'role' | 'label'>;
/** The props of `wpp-canvas-modal`, all optional — published as `JSX.WppCanvasModal`. */
interface WppCanvasModalOwnProps {
    /**
     * The action bar at the bottom of the panel, below a divider: exactly two items, the first the
     * secondary (left) button, the second the primary (right) one - 40 px `WppRegularButton`s sharing the
     * width, 12 px apart. Each item's `label` is the button's text and `onClick` its click handler;
     * its other keys are `WppRegularButton` props or `data-*` attributes. Without exactly two items there
     * is no action bar.
     */
    actionsConfig?: CanvasModalActionsConfig;
    /**
     * The panel's landmark: `role` (default `complementary`, kept when only `label` is given) and
     * `label`, its accessible name. Without `label` the panel is named by `panelTitle`.
     */
    ariaProps?: CanvasModalAriaProps;
    /**
     * The accessible names of the close button (`closeIconLabel`, default "Close side panel") and
     * of the resize handle (`resizeHandleLabel`, default "Resize side panel"), for translating them.
     */
    locales?: Partial<CanvasModalLocalesType>;
    /**
     * Fires when the user asks to close the panel: the close button (`reason: 'crossClick'`), or
     * Escape with focus inside the panel (`'escapePress'`). The panel does not close itself: set
     * `open` to `false`.
     */
    onWppCanvasModalClose?: (event: WppCanvasModalCustomEvent<CanvasModalCloseDetails>) => void;
    /**
     * Fires when the panel has finished hiding, with the `reason` of the request that closed it, if
     * any. Bubbles.
     */
    onWppCanvasModalCloseComplete?: (event: WppCanvasModalCustomEvent<CanvasModalCloseDetails>) => void;
    /**
     * Fires when the panel starts hiding, with the `reason` of the request that closed it, if any.
     * Bubbles.
     */
    onWppCanvasModalCloseStart?: (event: WppCanvasModalCustomEvent<CanvasModalCloseDetails>) => void;
    /**
     * Fires when the panel has finished showing; focus then moves into the panel. Bubbles.
     */
    onWppCanvasModalOpenComplete?: (event: WppCanvasModalCustomEvent<void>) => void;
    /**
     * Fires when the panel starts showing. Bubbles.
     */
    onWppCanvasModalOpenStart?: (event: WppCanvasModalCustomEvent<void>) => void;
    /**
     * Fires when the user changes the panel's width with its resize handle - dragging its left edge,
     * or the arrow keys (10 px a press), Home and End: once on release for a drag, on every step for
     * the keyboard. `detail.width` is the new width, 280 to 440 px.
     */
    onWppCanvasModalResize?: (event: WppCanvasModalCustomEvent<CanvasModalResizeDetails>) => void;
    /**
     * Shows the panel: it slides in at the right edge of the viewport, full height, 280 px wide.
     * `openPanel()` and `closePanel()` change it too.
     */
    open?: boolean;
    /**
     * The header's title: one line of `body-sm-strong` text, cut with an ellipsis - and shown whole in a
     * tooltip - when it does not fit. Also the panel's accessible name, unless `ariaProps.label` is set.
     */
    panelTitle?: string;
    /**
     * The panel's stacking order on the page. Default 920 (`Z_INDEX.SIDE_MODAL`).
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppCanvasModal`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppCanvasModalProps extends WppCanvasModalOwnProps, Omit<WppBaseProps<HTMLWppCanvasModalElement>, keyof WppCanvasModalOwnProps> {
}
/** The own props as the element exposes them (`Components.WppCanvasModal`). */
interface WppCanvasModalElementProps {
    /**
     * Configuration for the two action buttons rendered at the bottom of the panel.  The `actionsConfig` is a tuple of exactly 2 items: - the first item renders as the secondary (left) button - the second item renders as the primary (right) button
     */
    actionsConfig?: CanvasModalActionsConfig;
    /**
     * Contains the panel `aria-` props.
     */
    ariaProps: CanvasModalAriaProps;
    /**
     * Defines the component locale types.
     */
    locales: Partial<CanvasModalLocalesType>;
    /**
     * If the side panel is open.
     */
    open: boolean;
    /**
     * The title displayed in the header section of the side panel.
     */
    panelTitle: string;
    /**
     * Defines the z-index of the WppCanvasModal.
     */
    zIndex: number;
}
/** The component's ref methods. */
interface WppCanvasModalMethods {
    /**
     * Method for closing the side panel.
     */
    closePanel(): Promise<void>;
    /**
     * Method for opening the side panel.
     */
    openPanel(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppCanvasModal` receives: its `detail`, dispatched on the element. */
export interface WppCanvasModalCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppCanvasModalElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppCanvasModal` (`docs/api/README.md` §1). */
        interface WppCanvasModal extends WppCanvasModalOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppCanvasModal`); `HTMLWppCanvasModalElement` extends it. */
        interface WppCanvasModal extends Readonly<WppCanvasModalElementProps>, WppCanvasModalMethods {
        }
    }
}
declare global {
    /** What a `WppCanvasModal` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppCanvasModalElement extends WppElement<Components.WppCanvasModal> {
    }
}
export {};
