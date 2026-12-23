/**
 * The public types of `wpp-media-viewer` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type MediaViewerSize = {
    width: number | `${number}%`;
    height: number | `${number}%`;
};
/**
 * `free` rotates around the screen axes with no fixed up direction, so the model can be turned on all
 * three axes. `fixed-up` keeps the model's up axis vertical, like a turntable.
 */
export type MediaViewerNavigationMode = 'free' | 'fixed-up';
export interface MediaViewerControlPanelConfig {
    showUploadButton?: boolean;
    showZoomControls?: boolean;
    showFullscreenButton?: boolean;
}
export type MediaViewerStatus = 'empty' | 'loading' | 'loaded' | 'error';
export type MediaViewerErrorReason = 'no-importable-file' | 'failed-to-load' | 'import-failed' | 'decoder-failed' | 'unsupported-file' | 'file-too-large' | 'webgl-unavailable' | 'context-lost';
export interface MediaViewerLoadEventDetail {
    /** Names of the files that make up the loaded model, main file first. */
    fileNames: string[];
    meshCount: number;
    triangleCount: number;
}
export interface MediaViewerErrorEventDetail {
    reason: MediaViewerErrorReason;
    /** Names of the files involved, when the error concerns files. */
    fileNames: string[];
    /** The error in words, from `locales`: the same sentence the error state and the live region show. */
    message: string;
    /** The engine's own message, in English, for logging. Not meant for the UI. */
    details?: string;
    /** The engine's own error code, when it gave one. Shown after the message in the error state. */
    code?: number;
}
export interface MediaViewerZoomChangeEventDetail {
    /** The new zoom level, in percent of the fitted view. */
    zoom: number;
}
export interface MediaViewerFullscreenChangeEventDetail {
    isFullscreen: boolean;
}
export interface MediaViewerUploadEventDetail {
    /** The files the user picked or dropped. Call `preventDefault()` on the event to stop the viewer opening them. */
    files: File[];
}
export interface MediaViewerLocales {
    /** Accessible name of the 3D view with a model. `{fileName}` is replaced with the main file name. */
    viewportLabel: string;
    viewportEmptyLabel: string;
    keyboardInstructions: string;
    uploadToolbarLabel: string;
    uploadButtonLabel: string;
    zoomToolbarLabel: string;
    zoomOutButtonLabel: string;
    zoomInButtonLabel: string;
    /** Visible zoom level. `{value}` is replaced with the percentage. */
    zoomLevelText: string;
    /** Accessible name of the zoom level action, which resets the view. Keep `{value}` in it so the name contains the visible text. */
    zoomResetButtonLabel: string;
    fullscreenToolbarLabel: string;
    enterFullscreenButtonLabel: string;
    exitFullscreenButtonLabel: string;
    loadingAnnouncement: string;
    /** `{fileName}` is replaced with the main file name. */
    loadedAnnouncement: string;
    /** Heading of the error state. */
    errorTitle: string;
    /** The error with the engine's code appended. `{message}` and `{code}` are replaced. */
    errorWithCodeText: string;
    retryButtonLabel: string;
    noImportableFileError: string;
    failedToLoadError: string;
    importFailedError: string;
    decoderFailedError: string;
    /** `{fileNames}` is replaced with the rejected file names. */
    unsupportedFileError: string;
    /** `{fileNames}` and `{maxFileSize}` (MB) are replaced. */
    fileTooLargeError: string;
    webglUnavailableError: string;
    contextLostError: string;
}
/** The props of `wpp-media-viewer`, all optional — published as `JSX.WppMediaViewer`. */
interface WppMediaViewerOwnProps {
    /**
     * The file extensions, without the dot, that can be uploaded or dropped; other files are turned away with `onWppError` (`unsupported-file`), the model staying. By default the 3D formats that open with no download (glTF, GLB, OBJ, STL, PLY, FBX, DAE, 3DS, 3MF, AMF, OFF, WRL, BIM) and the files they reference (BIN, MTL and images). STEP, IGES, BREP, FCStd, IFC and 3dm also open, downloading their decoders (see the docs page). Keep it to the formats the app expects.
     */
    acceptedFileExtensions?: string[];
    /**
     * The 3D view's ARIA attributes: `label` replaces the name built from `locales` ("3D model viewer, model.glb").
     */
    ariaProps?: AriaProps;
    /**
     * Which toolbars show, each by default: `showUploadButton` (the upload button; hidden, dropping files is off too), `showZoomControls` (zoom out, the zoom level - a click resets the view - and zoom in) and `showFullscreenButton` (shown only where the browser allows fullscreen). Zoom and fullscreen act on a model, so they are disabled until one is shown; no toolbar shows while a model loads or a file is dragged over.
     */
    controlPanelConfig?: MediaViewerControlPanelConfig;
    /**
     * The texts in the app's language - the view's name and keyboard instructions, the toolbars' and buttons' names, what the live region announces, and the error state's words - each falling back to its English default. `{fileName}`, `{value}`, `{message}`, `{code}`, `{fileNames}` and `{maxFileSize}` in a text are filled in.
     */
    locales?: Partial<MediaViewerLocales>;
    /**
     * The largest file, in MB, that can be uploaded or dropped; a larger one is turned away with `onWppError` (`file-too-large`), the model staying. No limit by default: set it to what the app's storage accepts.
     */
    maxFileSize?: number;
    /**
     * How a drag turns the model: `free` on all three axes; `fixed-up` keeping its up axis vertical, like a turntable.
     */
    navigationMode?: MediaViewerNavigationMode;
    /**
     * Fires when a model can't be shown, or uploaded files are rejected. A failed load shows the error state, but files turned away before loading starts leave the model on screen, so handle those - otherwise a rejected upload looks to a sighted user like nothing happened. `detail.message` is the error in words, and the same words go to the viewer's live region for screen readers.
     */
    onWppError?: (event: WppMediaViewerCustomEvent<MediaViewerErrorEventDetail>) => void;
    /**
     * Fires when the viewer enters or leaves fullscreen.
     */
    onWppFullscreenChange?: (event: WppMediaViewerCustomEvent<MediaViewerFullscreenChangeEventDetail>) => void;
    /**
     * Fires when a model has loaded and is shown.
     */
    onWppLoad?: (event: WppMediaViewerCustomEvent<MediaViewerLoadEventDetail>) => void;
    /**
     * Fires when the user picks or drops files that pass validation, before they open. Call `preventDefault()` on the event to keep the current model, for example to store the files and then set `src`.
     */
    onWppUpload?: (event: WppMediaViewerCustomEvent<MediaViewerUploadEventDetail>) => void;
    /**
     * Fires when the zoom level changes, however it changed: the zoom actions, the wheel, a pinch, a keyboard press, `fitToView()` or `resetView()`.
     */
    onWppZoomChange?: (event: WppMediaViewerCustomEvent<MediaViewerZoomChangeEventDetail>) => void;
    /**
     * The viewer's `width` and `height`: a number of px, or a percentage of its container (`'50%'`). 400 x 400 px by default, and never smaller.
     */
    size?: MediaViewerSize;
    /**
     * The model's URL, or its files' URLs when it is split over several (a `.gltf` with its `.bin` and textures, an `.obj` with its `.mtl`). A new value loads it, the skeleton over the surface meanwhile; an empty one shows the empty view.
     */
    src?: string | string[];
}
/**
 * The component's props: its own props (`JSX.WppMediaViewer`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppMediaViewerProps extends WppMediaViewerOwnProps, Omit<WppBaseProps<HTMLWppMediaViewerElement>, keyof WppMediaViewerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppMediaViewer`). */
interface WppMediaViewerElementProps {
    /**
     * File extensions, without the dot, that can be uploaded or dropped. Other files are rejected with an error. The default list covers the 3D formats that open without downloading anything, plus the files they reference. SVG is left out because the 2D image viewer will handle it.
     */
    acceptedFileExtensions: string[];
    /**
     * `aria-` attributes for the 3D view. `label` replaces the accessible name built from `locales`.
     */
    ariaProps: AriaProps;
    /**
     * Which toolbars to show. Hiding the upload button also turns off dropping files on the viewer. Zoom and fullscreen act on the model, so they are disabled until one is on screen. The toolbars themselves are hidden while a model loads and while a file is dragged over the viewer; the error state keeps them, zoom and fullscreen disabled, so Upload can pick another file.
     */
    controlPanelConfig: MediaViewerControlPanelConfig;
    /**
     * Overrides for the viewer's text and accessible names.
     */
    locales: Partial<MediaViewerLocales>;
    /**
     * Largest file, in MB, that can be uploaded or dropped. No limit by default.
     */
    maxFileSize?: number;
    /**
     * How dragging rotates the model. `free` turns it on all three axes; `fixed-up` keeps its up axis vertical.
     */
    navigationMode: MediaViewerNavigationMode;
    /**
     * Size of the viewer. Numbers are pixels; strings are percentages. Defaults to 400 × 400 pixels, which is also the minimum.
     */
    size: MediaViewerSize;
    /**
     * URL of the model to show, or a list of URLs when the model is split over several files (for example a `.gltf` with its `.bin` and textures, or an `.obj` with its `.mtl`). An empty value shows the empty state.
     */
    src: string | string[];
}
/** The component's ref methods. */
interface WppMediaViewerMethods {
    /**
     * Fits the model into the view, keeping its orientation.
     */
    fitToView(): Promise<void>;
    /**
     * Returns to the orientation the model opened with, fitted into the view.
     */
    resetView(): Promise<void>;
    /**
     * Enters or leaves fullscreen. Does nothing without a model or where the browser doesn't allow fullscreen. Browsers only grant it from a user gesture, so a call made outside one is refused and warns in the console.
     */
    toggleFullscreen(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppMediaViewer` receives: its `detail`, dispatched on the element. */
export interface WppMediaViewerCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppMediaViewerElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppMediaViewer` (`docs/api/README.md` §1). */
        interface WppMediaViewer extends WppMediaViewerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppMediaViewer`); `HTMLWppMediaViewerElement` extends it. */
        interface WppMediaViewer extends Readonly<WppMediaViewerElementProps>, WppMediaViewerMethods {
        }
    }
}
declare global {
    /** What a `WppMediaViewer` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppMediaViewerElement extends WppElement<Components.WppMediaViewer> {
    }
}
export {};
