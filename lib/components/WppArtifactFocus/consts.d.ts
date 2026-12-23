import type { ArtifactFocusAction, ArtifactFocusLocales } from './types.js';
/** The default texts, under the app's `locales`. */
export declare const LOCALES_DEFAULTS: ArtifactFocusLocales;
/** The icon before the title until `titleIcon` names another: Figma's Document (116019:3163). */
export declare const DEFAULT_TITLE_ICON = "wpp-icon-document";
export declare const PIN_ACTION_ID = "pin";
export declare const COPY_ACTION_ID = "copy";
/** While the pin is on, its icon shows that state and its label (`unpinAction`) names what a click does. */
export declare const PINNED_ICON = "wpp-icon-pinned";
/** While Copy confirms a copy, as a chat message's does: a checkmark, and `copiedAction` as its label. */
export declare const COPIED_ICON = "wpp-icon-done";
/** How long, in ms, Copy confirms a copy before it shows Copy again. */
export declare const COPIED_CONFIRMATION_TIMEOUT = 3000;
/**
 * The artifact's least width, in px: the resize handle's `aria-valuemin`, where Home goes, and the
 * stylesheet's `min-width` (Figma 116019:3163's min width; keep the two in step).
 */
export declare const MIN_WIDTH = 440;
/** What each Left or Right arrow press on the resize handle adds or takes away, in px. */
export declare const RESIZE_KEYBOARD_STEP = 10;
/** The header's actions, always shown, in the design's order (Figma 115999:2986): their names from `locales`. */
export declare const getDefaultActions: (locales: ArtifactFocusLocales) => ArtifactFocusAction[];
