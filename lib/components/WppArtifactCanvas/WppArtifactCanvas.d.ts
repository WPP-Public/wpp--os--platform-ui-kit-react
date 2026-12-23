import type { WppArtifactCanvasProps } from './types.js';
/**
 * WppArtifactCanvas - a card on an AI canvas (a React Flow node): a header with an icon and its title, the
 * content in its body (the `body` slot), and a footer of actions - Copy, Download and Delete, then a
 * "more" menu of the app's `actions` and Pin. The node's connection handles go in the `handles` slot.
 *
 * Figma: ArtifactCanvas (103791:1824, [DS] Components 5.0) - size (xs 280, sm 440, md 600, lg 760, xl 1200
 * px wide, 280 px tall) x state: default (background/primary, radius/lg, shadow/sm, a border-width/sm
 * border/tertiary stroke), hover (shadow/md), active (the stroke border/brand, `isSelected`). Its sockets are
 * the app's handles (`WppHandle`), centred on the artifact's edge, not drawn here.
 *
 * API: `./types.ts`
 */
export declare const WppArtifactCanvas: import("react").ForwardRefExoticComponent<WppArtifactCanvasProps & import("react").RefAttributes<HTMLWppArtifactCanvasElement>>;
