import type { ImportResult } from '../../vendor/online-3d-viewer/o3dv.module.js';
import type { MediaViewerErrorReason, MediaViewerNavigationMode } from './types.js';
/**
 * The 3D engine's driver for `WppMediaViewer`: one canvas and one engine
 * `Viewer` a viewer, a model loader a load, and a full teardown. The component loads this module on
 * first use (`import()`), so a page shows no 3D engine until it shows a viewer; it is the only module
 * importing the engine - the patched copy in `src/vendor/` (`scripts/vendor-o3dv.cjs`).
 */
export interface RendererCallbacks {
    /** The zoom may have changed, by the wheel, a pinch or a drag (the engine's own navigation). */
    onZoomChange: () => void;
    /** The browser lost the 3D context (a GPU reset): the view stopped working. */
    onContextLost: () => void;
}
export interface LoadHandlers {
    onSuccess: (result: ImportResult) => void;
    onError: (reason: MediaViewerErrorReason, details?: string, code?: number) => void;
}
export declare class ModelRenderer {
    private readonly container;
    private readonly callbacks;
    private readonly viewer;
    private readonly canvas;
    private loader;
    private generation;
    private boundingSphere;
    private initialCamera;
    private navigationMode;
    private width;
    private height;
    private pixelRatioQuery;
    private destroyed;
    constructor(container: HTMLElement, callbacks: RendererCallbacks);
    private readonly onNavigation;
    private readonly onContextLost;
    private readonly onPixelRatioChange;
    /** Throws when the browser cannot make a WebGL context. */
    init(): void;
    get hasModel(): boolean;
    setBackgroundColor(rgb: [number, number, number]): void;
    setNavigationMode(mode: MediaViewerNavigationMode): void;
    resize(width: number, height: number): void;
    /**
     * Loads a model from URLs or files. A later load, `clear()` or `destroy()` discards this one's result.
     * Each load has its own loader, so it never merges with an earlier load's files.
     */
    load(source: string[] | File[], handlers: LoadHandlers): void;
    /** Removes the model and discards a load in progress. */
    clear(): void;
    /** The zoom level, in percent of the fitted view; 100 with no model. */
    getZoom(): number;
    /** Multiplies the camera's distance by `factor`, within the zoom's bounds. */
    zoomBy(factor: number): void;
    /** Fits the model into the view, keeping its orientation. */
    fitView(): void;
    /** Back to the orientation the model opened with, fitted into the view. */
    reset(): void;
    /** Turns the camera around the model, as a pointer drag of the same angle does. */
    orbit(angleXDeg: number, angleYDeg: number): void;
    /** Moves the view sideways or up and down, by a share of the camera's distance. */
    pan(ratioX: number, ratioY: number): void;
    destroy(): void;
    private showModel;
    private clearModel;
    private getFitDistance;
    private setDistance;
    private watchPixelRatio;
}
