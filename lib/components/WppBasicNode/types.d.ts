/**
 * The public types of `wpp-basic-node` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface BasicNodeAction {
    icon: `wpp-icon-${string}`;
    label: string;
}
export interface BasicNodeLocales {
    playAction: string;
    stopAction: string;
    reRunAction: string;
    filterAction: string;
    uploadFileAction: string;
    /**
     * Visually hidden text announced by screen readers before the error message, identifying the node in error.
     */
    errorAnnouncement: string;
    /**
     * Accessible label of the button that closes the error inline message.
     */
    dismissErrorAction: string;
}
export type BasicNodeAriaProps = Pick<AriaProps, 'label'>;
/** The props of `wpp-basic-node`, all optional — published as `JSX.WppBasicNode`. */
interface WppBasicNodeOwnProps {
    /**
     * Extra actions, in the "+" menu after Upload: each a list item with its icon (an icon's tag name,
     * `wpp-icon-eye-on`) and label, firing `onWppActionClick` with it.
     */
    actions?: BasicNodeAction[];
    /**
     * `label` names the "+" button that opens the actions menu (default 'Open node actions').
     */
    ariaProps?: BasicNodeAriaProps;
    /**
     * Puts the node in error: a 1 px `--wpp-color-border-negative` border inside its edge, the error icon in the header, and the message
     * in an error inline message at the top of the body, announced. Its close button dismisses the
     * message (`onWppDismissError`); the icon then holds it in a tooltip and is a Tab stop. A new message
     * shows it again; `undefined` (default) clears the error. While loading, no border.
     */
    errorMessage?: string | undefined;
    /**
     * Running: a 2 px arc with a soft glow behind it rotates round the outside of the node, which keeps its
     * border (under reduced motion, a still ring with no glow), and the primary action is Stop.
     */
    isLoading?: boolean;
    /**
     * Ran before: the primary action is Re-run, with the refresh icon, shown even when the node is not
     * selected and enabled whatever the body holds. `isLoading` wins.
     */
    isReRun?: boolean;
    /**
     * Draws the node selected: a 1 px `--wpp-color-border-brand` border inside its edge, and the primary action Run, disabled while
     * the body is empty. Pass React Flow's `selected` node prop.
     */
    isSelected?: boolean;
    /**
     * The actions' names, each read by screen readers and shown in its tooltip: `playAction` (default
     * 'Run'), `stopAction` ('Stop'), `reRunAction` ('Re-run'), `filterAction` ('Settings'),
     * `uploadFileAction` ('Upload') and `dismissErrorAction` ('Dismiss error message'); and
     * `errorAnnouncement` ('{nodeTitle} error:'), read before the error message, `{nodeTitle}` replaced
     * with the title.
     */
    locales?: Partial<BasicNodeLocales>;
    /**
     * The header's title, `body-sm-accent` on one line; a title too long is cut with an ellipsis and shown whole
     * in a tooltip on hover.
     */
    nodeTitle?: string;
    /**
     * An action clicked: Settings, the primary action (Run, Stop or Re-run) or an entry of the "+" menu
     * (Upload and `actions`). `detail`: that action's `icon` and `label` - Settings is `wpp-icon-gear`.
     * Bubbles.
     */
    onWppActionClick?: (event: WppBasicNodeCustomEvent<BasicNodeAction>) => void;
    /**
     * The error message's close button clicked. The error icon stays in the header until
     * `errorMessage` is cleared.
     */
    onWppDismissError?: (event: WppBasicNodeCustomEvent<void>) => void;
}
/**
 * The component's props: its own props (`JSX.WppBasicNode`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppBasicNodeProps extends WppBasicNodeOwnProps, Omit<WppBaseProps<HTMLWppBasicNodeElement>, keyof WppBasicNodeOwnProps> {
}
/** The own props as the element exposes them (`Components.WppBasicNode`). */
interface WppBasicNodeElementProps {
    /**
     * Defines the additional actions available for the Basic Node. The actions are added to the dropdown menu in the footer section. The `icon` should correspond to a valid icon name in the design system.
     */
    actions: BasicNodeAction[];
    /**
     * Defines the ARIA props for the button of the actions menu.
     */
    ariaProps: BasicNodeAriaProps;
    /**
     * Defines the error message of the node. When provided, the node is rendered in the error state: an error icon is displayed in the header and the message is shown in an inline message at the top of the body.
     */
    errorMessage: string | undefined;
    /**
     * Defines whether the node is in a loading state. If true, an arc rotates around the border of the node with a soft glow behind it.
     */
    isLoading: boolean;
    /**
     * Defines whether the node is in the re-run state. When true (and not loading), the primary action button shows a refresh icon instead of the play icon, indicating the node can be run again.
     */
    isReRun: boolean;
    /**
     * Defines if the WppBasicNode is selected. The value of this property should be available in the `props: NodeProps`, which are handled by React Flow.
     */
    isSelected: boolean;
    /**
     * Indicates the locales for the basic-node component
     */
    locales: Partial<BasicNodeLocales>;
    /**
     * Defines the title of the node, which is displayed in the header section. This prop is required.
     */
    nodeTitle: string;
}
/** The event an `onWpp*` prop of `WppBasicNode` receives: its `detail`, dispatched on the element. */
export interface WppBasicNodeCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppBasicNodeElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppBasicNode`, this library's `JSX.WppBasicNode` (`docs/api/README.md` §1). */
        interface WppBasicNode extends WppBasicNodeOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppBasicNode`); `HTMLWppBasicNodeElement` extends it. */
        interface WppBasicNode extends Readonly<WppBasicNodeElementProps> {
        }
    }
}
declare global {
    /** What a `WppBasicNode` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppBasicNodeElement extends WppElement<Components.WppBasicNode> {
    }
}
export {};
