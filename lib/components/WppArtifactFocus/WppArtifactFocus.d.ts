import type { WppArtifactFocusProps } from './types.js';
/**
 * WppArtifactFocus - an artifact opened beside a chat, on the right of a split view: a 64 px header -
 * a title with its icon and an optional version selector, the Quote, Pin, Copy and Download actions, a
 * "More actions" menu of the app's own and a close button - and the artifact's content below it, in
 * the `body` slot. It fills its parent's height and width, up to its `max-width`; its left border is a
 * handle that resizes it, between 440 px and that `max-width`.
 *
 * Behaviour:
 * - The actions only emit `wppActionClick`, the app performs them: the pin flips on its own and the
 *   event reports the state it ends in; Copy confirms the app's copy for 3 s (a checkmark, "Copied").
 * - The resize handle is a window splitter: a drag (the primary button) or the arrow keys (10 px a
 *   press), Home (440 px) and End (as wide as allowed); `width` keeps the result, in the unit it was
 *   given in, and `wppResize` fires on release for a drag, on every step for the keyboard.
 * - The body has no padding; while its content overflows it is a named region in the Tab order, so a
 *   keyboard user can scroll it.
 *
 * Accessibility: Copy's confirmation is announced to screen readers; a cut title is a Tab stop whose
 * tooltip opens on focus; and the resize handle names the artifact it resizes (`aria-controls`).
 *
 * Figma: ArtifactFocus `116019:3163` (the Artifact page) - its Title (115999:2987) and Actions (115999:2986)
 * parts. API: `./types.ts`.
 */
export declare const WppArtifactFocus: import("react").ForwardRefExoticComponent<WppArtifactFocusProps & import("react").RefAttributes<HTMLWppArtifactFocusElement>>;
