/**
 * The public types of `wpp-artifact-focus` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface ArtifactFocusAction {
    /** Identifier of the action. */
    id: 'quote' | 'pin' | 'copy' | 'download';
    /** Icon of the action. */
    icon: `wpp-icon-${string}`;
    /** Tooltip and accessible label of the action. */
    label: string;
    /** Set in the `wppActionClick` detail of the pin action: whether the pin is on after the click. */
    isActive?: boolean;
}
export interface ArtifactFocusMenuAction {
    /** Stable identifier of the action, used to identify it in the `wppActionClick` event. */
    id: string;
    /** Text of the menu item. */
    label: string;
    /** Optional icon rendered before the label. */
    icon?: `wpp-icon-${string}`;
    /** Disables the menu item. */
    disabled?: boolean;
}
/**
 * Detail of the `wppActionClick` event: the clicked header action (with the state the pin ends in) or
 * "More actions" menu item. A single named type, as the Angular wrapper generator only imports the first
 * type of an inline union.
 */
export type ArtifactFocusActionClickDetail = ArtifactFocusAction | ArtifactFocusMenuAction;
export interface ArtifactFocusVersion {
    /** Stable identifier of the version. */
    id: string;
    /** Text shown for the version, e.g. `Version 1`. */
    label: string;
}
/**
 * Width of the artifact: a number of pixels, or a percentage of its parent, e.g. `'40%'`.
 */
export type ArtifactFocusWidth = number | `${number}%`;
/**
 * Detail of the `wppResize` event: the width the artifact was resized to, in the unit its `width` was given in
 * (pixels, unless it was a percentage of its parent).
 */
export interface ArtifactFocusResizeDetail {
    width: ArtifactFocusWidth;
}
export interface ArtifactFocusLocales {
    quoteAction: string;
    pinAction: string;
    unpinAction: string;
    copyAction: string;
    copiedAction: string;
    downloadAction: string;
    moreActionsLabel: string;
    closeAction: string;
    resizeHandleLabel: string;
    versionSelectorLabel: string;
    bodyLabel: string;
}
export type ArtifactFocusAriaProps = Pick<AriaProps, 'label' | 'labelledby' | 'describedby'>;
/** The props of `wpp-artifact-focus`, all optional — published as `JSX.WppArtifactFocus`. */
interface WppArtifactFocusOwnProps {
    /**
     * The artifact region's ARIA attributes: `label` names it, `labelledby` points at what names it, `describedby` at what describes it. Unnamed, the region takes `artifactTitle` as its name.
     */
    ariaProps?: ArtifactFocusAriaProps;
    /**
     * The title in the header, M-Strong, after its icon: one line, cut with an ellipsis where the header has no room, and then shown whole in a tooltip on hover and on keyboard focus. It also names the region, unless `ariaProps` names it.
     */
    artifactTitle?: string;
    /**
     * The texts in the app's language, each falling back to its English default: the actions' names and tooltips (`quoteAction` "Quote", `pinAction` "Pin", `unpinAction` "Unpin", `copyAction` "Copy", `copiedAction` "Copied", `downloadAction` "Download", `moreActionsLabel` "More actions", `closeAction` "Close"), the resize handle's name (`resizeHandleLabel` "Resize artifact"), the version selector's (`versionSelectorLabel` "Version", before the selected version) and the scrolling body's (`bodyLabel` "Artifact content").
     */
    locales?: Partial<ArtifactFocusLocales>;
    /**
     * The app's own actions, in a "More actions" menu after Download: each a menu item with its `label`, its `icon` before it, and `disabled` greying it out; picking one emits `onWppActionClick` with it. None: no "More actions" button. Quote, Pin, Copy and Download are always shown.
     */
    menuActions?: ArtifactFocusMenuAction[];
    /**
     * Emitted when a header action or a "More actions" menu item is clicked. For the pin, the detail carries the state it ends in (`isActive`).
     */
    onWppActionClick?: (event: WppArtifactFocusCustomEvent<ArtifactFocusActionClickDetail>) => void;
    /**
     * Emitted when the close button is clicked.
     */
    onWppClose?: (event: WppArtifactFocusCustomEvent<void>) => void;
    /**
     * Emitted when the user resizes the artifact: once on release for a pointer drag, and on every step for keyboard resizing. The detail contains the new width, in the unit `width` was given in: pixels, or a percentage of the parent.
     */
    onWppResize?: (event: WppArtifactFocusCustomEvent<ArtifactFocusResizeDetail>) => void;
    /**
     * Emitted when the user picks a version from the version selector.
     */
    onWppVersionSelect?: (event: WppArtifactFocusCustomEvent<ArtifactFocusVersion>) => void;
    /**
     * The `id` of the version the selector shows and checks in its menu. Unset, or naming no version: the first. Picking another version sets it.
     */
    selectedVersionId?: string;
    /**
     * The icon before the title, in `--wpp-color-foreground-tertiary`, by its tag: an icon of this library (`wpp-icon-document`, the default). A tag with no icon shows none.
     */
    titleIcon?: `wpp-icon-${string}`;
    /**
     * The artifact's versions: a selector after the title shows the selected one's `label`, with a menu of them all to pick from. None: no selector.
     */
    versions?: ArtifactFocusVersion[];
    /**
     * The artifact's width: a number of px (never wider than its container), or a percentage of its parent (`'40%'`). Unset, it fills its parent, up to its `max-width` (set that with CSS on the element). Always at least 440 px and at most its `max-width`. A resize sets it, in the same unit, so the app can store it and pass it back.
     */
    width?: ArtifactFocusWidth;
}
/**
 * The component's props: its own props (`JSX.WppArtifactFocus`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppArtifactFocusProps extends WppArtifactFocusOwnProps, Omit<WppBaseProps<HTMLWppArtifactFocusElement>, keyof WppArtifactFocusOwnProps> {
}
/** The own props as the element exposes them (`Components.WppArtifactFocus`). */
interface WppArtifactFocusElementProps {
    /**
     * Defines the ARIA attributes of the artifact region. Its accessible name defaults to the artifact's title.
     */
    ariaProps: ArtifactFocusAriaProps;
    /**
     * Defines the title of the artifact, displayed in the header. A title that doesn't fit is truncated and shown in full in a tooltip.
     */
    artifactTitle: string;
    /**
     * Indicates the locales for the focus artifact component.
     */
    locales: Partial<ArtifactFocusLocales>;
    /**
     * Defines the additional actions of the header. The Quote, Pin, Copy and Download actions are always rendered; the actions passed here are listed in a "More actions" menu after them. When none are passed, the "More actions" button is hidden.
     */
    menuActions: ArtifactFocusMenuAction[];
    /**
     * Defines the id of the selected version. Defaults to the first version. The component keeps it in sync when the user picks a version from the selector.
     */
    selectedVersionId?: string;
    /**
     * Defines the icon rendered before the title. Should be a valid icon name from the library.
     */
    titleIcon: `wpp-icon-${string}`;
    /**
     * Defines the versions of the artifact. When at least one version is passed, a version selector is shown next to the title.
     */
    versions: ArtifactFocusVersion[];
    /**
     * Defines the width of the artifact: a number of pixels, or a percentage of its parent, e.g. `'40%'`. Until it's set, the artifact fills its parent, up to its `max-width`. The component keeps it in sync when the user resizes the artifact, in the same unit, so the app can store it and pass it back later: a percentage stays a percentage, so the artifact keeps its share of the parent when the parent's width changes. It is kept between the minimum width (440px) and its `max-width`, and a number of pixels never makes it wider than its container.
     */
    width?: ArtifactFocusWidth;
}
/** The event an `onWpp*` prop of `WppArtifactFocus` receives: its `detail`, dispatched on the element. */
export interface WppArtifactFocusCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppArtifactFocusElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppArtifactFocus` (`docs/api/README.md` §1). */
        interface WppArtifactFocus extends WppArtifactFocusOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppArtifactFocus`); `HTMLWppArtifactFocusElement` extends it. */
        interface WppArtifactFocus extends Readonly<WppArtifactFocusElementProps> {
        }
    }
}
declare global {
    /** What a `WppArtifactFocus` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppArtifactFocusElement extends WppElement<Components.WppArtifactFocus> {
    }
}
export {};
