/**
 * The public types of `wpp-artifact-canvas` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type ArtifactCanvasSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export interface ArtifactCanvasAction {
    icon: `wpp-icon-${string}`;
    label: string;
}
export interface ArtifactCanvasLocales {
    duplicateAction: string;
    downloadAction: string;
    deleteAction: string;
    pinAction: string;
}
export type ArtifactCanvasAriaProps = Pick<AriaProps, 'label'>;
/** The props of `wpp-artifact-canvas`, all optional — published as `JSX.WppArtifactCanvas`. */
interface WppArtifactCanvasOwnProps {
    /**
     * Extra actions, in the footer's "more" menu: each a list item with its icon (an icon's tag name,
     * `wpp-icon-eye-on`) and label, firing `onWppActionClick` with it. Copy, Download and Delete are
     * always in the footer itself.
     */
    actions?: ArtifactCanvasAction[];
    /**
     * `label` names the "more" button that opens the actions menu (default 'Open node actions').
     */
    ariaProps?: ArtifactCanvasAriaProps;
    /**
     * The header's title, `body-sm-accent` on one line; a title too long is cut with an ellipsis and shown whole
     * in a tooltip on hover.
     */
    artifactTitle?: string;
    /**
     * Draws the artifact selected: its 1 px border, inside its edge, in `--wpp-color-border-brand`; nothing inside
     * moves. Pass React Flow's `selected` node prop.
     */
    isSelected?: boolean;
    /**
     * The actions' names, each read by screen readers and shown in its tooltip: `duplicateAction`
     * (default 'Copy'), `downloadAction` ('Download'), `deleteAction` ('Delete') and `pinAction`
     * ('Pin').
     */
    locales?: Partial<ArtifactCanvasLocales>;
    /**
     * An action clicked: Copy, Download or Delete in the footer, or an entry of the "more" menu (Pin
     * and `actions`). `detail`: that action, its `icon` and `label`. Bubbles.
     */
    onWppActionClick?: (event: WppArtifactCanvasCustomEvent<ArtifactCanvasAction>) => void;
    /**
     * Where Pin goes among `actions` in the menu: 0 (default) first, past the last one last.
     */
    pinActionPosition?: number;
    /**
     * The width: `xs` 280 px (default), `sm` 440 px, `md` 600 px, `lg` 760 px, `xl` 1200 px. `s`, `m` and `l` are not accepted (Figma's names only). The height
     * follows the body: at least 280 px, at most 1200 px, the body scrolling past it.
     */
    size?: ArtifactCanvasSize;
    /**
     * A 20 px icon before the title, by its tag name (`wpp-icon-document`), in `--wpp-color-foreground-tertiary`, 22 px
     * in, the title 10 px after it. None: the title starts 22 px in, where the icon would.
     */
    titleIcon?: `wpp-icon-${string}`;
    /**
     * Puts Pin in the "more" menu (default). Off, with no `actions`, the menu and its button are not
     * drawn.
     */
    withPinAction?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppArtifactCanvas`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppArtifactCanvasProps extends WppArtifactCanvasOwnProps, Omit<WppBaseProps<HTMLWppArtifactCanvasElement>, keyof WppArtifactCanvasOwnProps> {
}
/** The own props as the element exposes them (`Components.WppArtifactCanvas`). */
interface WppArtifactCanvasElementProps {
    /**
     * Defines the additional actions available for the artifact. The actions are added to the dropdown menu in the footer section. The `icon` should correspond to a valid icon name in the design system.
     */
    actions: ArtifactCanvasAction[];
    /**
     * Defines the ARIA-label for the button of the actions menu.
     */
    ariaProps: ArtifactCanvasAriaProps;
    /**
     * Defines the title of the artifact, which is displayed in the header section. This prop is required.
     */
    artifactTitle: string;
    /**
     * Defines if the WppArtifactCanvas is selected. The value of this property should be available in the `props: NodeProps`, which are handled by React Flow.
     */
    isSelected: boolean;
    /**
     * Indicates the locales for the artifact component
     */
    locales: Partial<ArtifactCanvasLocales>;
    /**
     * Allows specifing the position in the dropdown list of the Pin action. By default, it will be rendered at the top of the list.
     */
    pinActionPosition: number;
    /**
     * Defines the artifact size. Setting this attribute changes the width of the artifact.
     */
    size: ArtifactCanvasSize;
    /**
     * Defines the icon that will be rendered on the left of the title. Should contain the name of a valid icon from the library.
     */
    titleIcon?: `wpp-icon-${string}`;
    /**
     * Allows removing the Pin action from the dropdown list, which is rendered by default.
     */
    withPinAction: boolean;
}
/** The event an `onWpp*` prop of `WppArtifactCanvas` receives: its `detail`, dispatched on the element. */
export interface WppArtifactCanvasCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppArtifactCanvasElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppArtifactCanvas` (`docs/api/README.md` §1). */
        interface WppArtifactCanvas extends WppArtifactCanvasOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppArtifactCanvas`); `HTMLWppArtifactCanvasElement` extends it. */
        interface WppArtifactCanvas extends Readonly<WppArtifactCanvasElementProps> {
        }
    }
}
declare global {
    /** What a `WppArtifactCanvas` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppArtifactCanvasElement extends WppElement<Components.WppArtifactCanvas> {
    }
}
export {};
