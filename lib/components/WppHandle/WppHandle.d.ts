import type { WppHandleProps } from './types.js';
/**
 * WppHandle - the dot on a flow node's edge where a connection starts (`source`) or ends (`target`),
 * placed inside a React Flow `Handle`. It draws a 12 px dot centred on the node's edge, the same place
 * in every state: this library's nodes draw their selected and loading strokes inside their box
 * (WppArtifactCanvas, WppBasicNode, WppChatNode), so the edge never moves, and Figma keeps its handles
 * centred on it (ArtifactCanvas's default 103791:1823 and active 103791:1817: both at -6 px).
 *
 * Figma (Handle 103292:9037, [DS] Components Next), by `connected`:
 * - unconnected: foreground/quaternary with shadow/sm (103290:9033); hover and focus foreground/tertiary,
 *   no shadow (103290:9034, 122658:4353);
 * - connected: foreground/brand, no shadow (103290:9035); hover and focus foreground/state/brand-hover
 *   (103290:9036, 122658:4361);
 * - focus adds the theme's focus ring (122658:4353 … 122658:4365).
 * The socket=input / output variants draw the same dot with an "Input" or "Output" label beside it; the
 * label is not built. Every handle is a tab stop (`tabIndex` 0), so keyboard focus can reach it and draw
 * Figma's focus state; an app may pass its own `tabIndex`.
 *
 * API: `./types.ts`
 */
export declare const WppHandle: import("react").ForwardRefExoticComponent<WppHandleProps & import("react").RefAttributes<HTMLWppHandleElement>>;
