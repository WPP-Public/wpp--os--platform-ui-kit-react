import type { WppTreeProps } from './types.js';
/**
 * WppTree - a tree of folders and files: a `WppTreeItem` per item of `data`, its children below it,
 * single or multiple selection, a search that hides what does not match, children loaded as their
 * parent opens (`lazyConfig`), and a long list drawn a window at a time (`withVirtualisation`).
 *
 * Figma has no Tree set: a tree is a stack of Tree Items (TreeItem 121763:2259), drawn by `WppTreeItem`;
 * what the tree adds - its padding, the loading skeletons, the empty text - has no Figma node: kept as
 * released (`sources-of-truth` section 3).
 *
 * The tree keeps its own copy of `data`: a click, a key or a ref method changes it and
 * fires `wppChange` with the new `treeState`, which an app writes back to `data`. A search only
 * fires the event: the tree shows the result once the app passes it back.
 *
 * Keyboard (W3C ARIA APG tree view): the tree is one Tab stop, its rows named by
 * `aria-activedescendant`; the arrow keys, Home and End move, Right and Left open, close and step in
 * and out, Enter and Space select, `*` opens every sibling, a letter jumps to the next title starting
 * with it. F2 moves focus to the row's actions, Tab between them and Escape back.
 *
 * API: `./types.ts`
 */
export declare const WppTree: import("react").ForwardRefExoticComponent<WppTreeProps & import("react").RefAttributes<HTMLWppTreeElement>>;
