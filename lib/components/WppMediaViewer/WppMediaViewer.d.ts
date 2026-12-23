import type { WppMediaViewerProps } from './types.js';
/**
 * WppMediaViewer - shows a 3D model that users rotate, move, zoom, view in fullscreen and replace by
 * uploading or dropping files: a 3D view (one Tab stop: the arrow keys turn the model, Shift and the
 * arrows move it, plus and minus zoom, Home resets it), with an upload toolbar and the zoom and
 * fullscreen toolbars over its foot.
 *
 * It renders with Online 3D Viewer (MIT), patched and copied into the library
 * (`src/vendor/`, `scripts/vendor-o3dv.cjs`; `docs/api/README.md` §1): the engine module loads on first
 * use, so a page downloads it only when it shows a viewer. Its driver, `modelRenderer.ts`, keeps one
 * WebGL context a viewer, hands a removed viewer's context to the next in WebKit, and tears down fully.
 *
 * Behaviour: loading fills the surface with a skeleton; a failed
 * load shows the error state - the reason in words, the engine's code where it gave one, and Retry where
 * there is something to retry; files turned away before loading (their type, `maxFileSize`) only fire
 * `wppError`, the model staying; every failure is spoken in the live region. Focus never falls to the
 * page: when the toolbar holding it steps aside or is disabled, it moves to the 3D view, and after a
 * keyboard Retry that fails again, to the new Retry button.
 *
 * Figma: Media Viewer `117118:25812` (the Data Display page) - Type=Object, Loading, Error and File Drag;
 * Image is a 2D image viewer, not built yet (no API). As Figma draws them, the error state keeps the zoom and fullscreen toolbars, disabled, and
 * a file dragged over the viewer hides the toolbars, leaving the outline alone.
 *
 * API: `./types.ts`.
 */
export declare const WppMediaViewer: import("react").ForwardRefExoticComponent<WppMediaViewerProps & import("react").RefAttributes<HTMLWppMediaViewerElement>>;
