import type { MediaViewerControlPanelConfig, MediaViewerErrorReason, MediaViewerLocales, MediaViewerSize } from './types.js';
/** Every `navigationMode`, checked against its type both ways - the story's options, the tests' loop. */
export declare const MEDIA_VIEWER_NAVIGATION_MODES: readonly ["free", "fixed-up"];
/** The default texts, under the app's `locales`. `{name}`: a value filled in. */
export declare const LOCALES_DEFAULTS: MediaViewerLocales;
/** The viewer's size until `size` gives another, and its least: Figma's 400 x 400 (117118:25813). */
export declare const DEFAULT_SIZE: MediaViewerSize;
/** Every toolbar shown, until `controlPanelConfig` hides one. */
export declare const DEFAULT_CONTROL_PANEL_CONFIG: Required<MediaViewerControlPanelConfig>;
/**
 * The 3D formats the engine opens without downloading anything, plus the files they reference (glTF
 * buffers, OBJ materials, textures). SVG is left out: the 2D image viewer will handle it.
 * STEP, IGES, BREP, IFC, 3dm and FCStd also work, but load their decoders from cdn.jsdelivr.net, so an
 * app opts in to them.
 */
export declare const DEFAULT_ACCEPTED_FILE_EXTENSIONS: string[];
/** The zoom level's bounds, in percent of the fitted view. */
export declare const MIN_ZOOM = 25;
export declare const MAX_ZOOM = 800;
/** The camera distance's multipliers for one zoom step. */
export declare const ZOOM_IN_FACTOR = 0.8;
export declare const ZOOM_OUT_FACTOR = 1.25;
/** Which way each arrow key turns or moves the model, as [x, y]. */
export declare const ARROW_DIRECTIONS: Record<string, [number, number]>;
/** The keyboard's steps: degrees per arrow press, and the pan distance as a share of the camera distance. */
export declare const ORBIT_STEP_DEGREES = 10;
export declare const PAN_STEP_RATIO = 0.05;
/** How the engine reports a decoder it could not download or start (Draco, STEP/IGES/BREP/FCStd, 3dm, IFC). */
export declare const DECODER_ERROR_MESSAGES: string[];
/**
 * The most canvases a WebKit page keeps for viewers made later: browsers allow about 16 live WebGL
 * contexts a page, so more would never be reused.
 */
export declare const MAX_POOLED_CANVASES = 16;
/**
 * How long, in ms, kept canvases wait for a new viewer before their contexts are released: a remount
 * replaces a viewer within moments; after this, nothing is held for a viewer that may never come.
 */
export declare const POOL_IDLE_TIMEOUT = 10000;
/** The `locales` text of each error. */
export declare const ERROR_LOCALE_KEYS: Record<MediaViewerErrorReason, keyof MediaViewerLocales>;
