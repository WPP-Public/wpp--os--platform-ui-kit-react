import type { Plugin } from 'tippy.js';
/**
 * Hides the popup on Escape while it is shown. It listens whatever `hideOnEsc` says:
 * every popup made through `menuListConfig` closes on Escape.
 *
 * One Escape closes one layer: the
 * popup listens in the capture phase, ahead of a dialog's page listener, and marks the Escape it
 * used (`preventDefault()`), which a dialog then leaves alone - a tooltip in a modal closes, the
 * modal stays.
 */
export declare const hideOnEsc: Plugin;
/**
 * Whether `target` is logically inside `popper`, counting the popups `popper` has opened: a nested
 * popup (a submenu) is appended elsewhere in the page, so the walk goes from each popup to its anchor.
 */
export declare const isWithinPopperTree: (popper: Element, target: Node) => boolean;
/** Hides the popup when focus leaves it for somewhere outside its popup tree (`hideOnPopperBlur: true`). */
export declare const hideOnPopperBlur: Plugin;
/**
 * Marks the popup's root so a modal treats it as inside itself: `portalInside: true` adds
 * `data-wpp-portal-inside`, a string names another attribute (`'foo'` or `'data-foo'`), `false` none.
 */
export declare const portalInside: Plugin;
