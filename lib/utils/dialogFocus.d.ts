/**
 * Keeps `root`'s dialog among the open ones while `open`, and returns whether it is on top: no open
 * dialog inside it, and every other open one around it or opened before it. One Escape then closes
 * one dialog, the top one, not every open one at once.
 */
export declare const useDialogLayer: (root: {
    readonly current: Element | null;
}, open: boolean) => (() => boolean);
/**
 * The deepest focused element, following `activeElement` down through open shadow roots:
 * `document.activeElement` reports only the outermost host (a custom element), never the control
 * inside it. This library renders no shadow roots, so here it is usually `document.activeElement`.
 */
export declare const getDeepActiveElement: () => Element | null;
/**
 * Wraps keyboard focus around a modal dialog, for the focus sentinels on either side of it: Tab past the last control lands on the first, Shift+Tab before the first on the last
 * (WAI-ARIA APG, Dialog pattern). A dialog without controls takes focus itself. Its tab stops in the
 * order they render - this library renders no shadow roots to walk into.
 */
export declare const focusDialogEdge: (dialog: HTMLElement | null, edge: "first" | "last") => void;
type FocusOwner = Element & {
    setFocus(): unknown;
};
/**
 * The component that draws `node`'s focus: the nearest one around it with a `setFocus()` that
 * renders it. A slot's wrapper is the boundary: content in one belongs to whatever renders
 * the component the slot is in, never to that component (a plain button in a `WppCard` is not the
 * card's to focus).
 */
export declare const getFocusOwner: (node: Element) => FocusOwner | null;
/**
 * Hands focus back to `target`, what had it before a dialog opened, if it is still on the page.
 * `withKeyboardRing`, for a dialog closed from the keyboard: through its owner's `setFocus()`, which
 * draws the component's keyboard ring - focusing the control alone draws none (WCAG 2.4.7). A dialog
 * dismissed with the pointer restores focus without it, as `:focus-visible` would.
 */
export declare const restoreFocus: (target: Element | null, { withKeyboardRing }?: {
    withKeyboardRing?: boolean | undefined;
}) => void;
export {};
