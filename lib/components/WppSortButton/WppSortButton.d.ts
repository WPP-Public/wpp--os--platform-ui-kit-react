import type { WppSortButtonProps } from './types.js';
/**
 * WppSortButton — a compact button for triggering a sort action, with an icon and a text label.
 *
 * API: `./types.ts`
 * Figma: SortButton set, node 54089:43917 in [DS] Components 5.0
 *
 * Dimensions from Figma node 54089:43915 (State=Idle):
 * - overall: 84x32px, corner-radius 6px, border 1px inside (strokeAlign=INSIDE)
 * - padding: 4px top/bottom, 12px left, 16px right, gap 8px between icon and text
 * - icon frame: 20x20px; text: body/sm/strong (`--wpp-font-size-sm`, `--wpp-font-weight-body-strong`,
 *   `--wpp-line-height-sm`)
 *
 * Pressed state: never aria-pressed from the component -- that would make it a toggle button
 * (docs/api/README.md section 2.7, same reasoning as WppMoreButton).
 */
export declare const WppSortButton: import("react").ForwardRefExoticComponent<WppSortButtonProps & import("react").RefAttributes<HTMLWppSortButtonElement>>;
