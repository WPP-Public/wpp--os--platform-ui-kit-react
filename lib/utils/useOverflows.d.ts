/**
 * Whether the element `getElement()` returns overflows its height - its content taller than it, so it
 * scrolls. A dialog's body uses it to be a tab stop only then: a keyboard user must be able to reach a
 * region that scrolls to scroll it (WCAG 2.1.1).
 *
 * Watched once per element, not rebuilt on every render: a ResizeObserver on the element and its
 * children (content growing inside a fixed-height element resizes only them), and a MutationObserver
 * that adds children appended later. `getElement` is read after every render, so an element that is
 * replaced (a dialog remounting its panel as a form) is followed.
 */
export declare const useOverflows: (getElement: () => HTMLElement | null) => boolean;
