import type { ArtifactCanvasAction, ArtifactCanvasLocales } from './types.js';
/** Every `size`, checked against `ArtifactCanvasSize` both ways - the story's options, the tests' loop. */
export declare const ARTIFACT_CANVAS_SIZES: readonly ["xs", "sm", "md", "lg", "xl"];
/** The default texts, which the app's `locales` override key by key. */
export declare const ARTIFACT_CANVAS_LOCALES_DEFAULTS: ArtifactCanvasLocales;
/** The three actions every artifact shows in its footer. */
export declare const artifactActions: (locales: ArtifactCanvasLocales) => ArtifactCanvasAction[];
/**
 * The height at which the body scrolls (Figma's Artifact `max-height`, 1200 px): from 1 px under it,
 * a divider shows above the actions, so with it the artifact never passes 1200 px.
 */
export declare const MAXIMUM_ARTIFACT_CANVAS_HEIGHT = 1200;
