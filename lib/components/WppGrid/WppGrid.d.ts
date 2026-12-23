import type { WppGridProps } from './types.js';
/**
 * WppGrid - a 24-column flexbox grid: a `container` lays out its `item` children in a
 * wrapping row, each item as wide as its size props say (`all`, then `sm` … `xxl` from their window
 * widths), spaced by the container's `rowSpacing` / `columnSpacing`.
 *
 * No Figma design: its classes, their conditions and its rules (`WppGrid.module.scss`, the released
 * grid stylesheet rule for rule and in its order, since equal-specificity item classes are settled
 * by order) are fixed by the release, as apps' layouts depend on them (`sources-of-truth` §3,
 * *Figma vs contract*; a person's decision, 2026-11-20, `docs/figma-components.json`).
 *
 * The host classes (`container`, `row`, `row-spacing-2`, `item-all-6` …), which apps select on, are
 * on the root unstyled; each has a module class beside it carrying its rule. A container's spacing
 * needs `rowSpacing` (`columnSpacing` alone sets nothing, and without it takes
 * `rowSpacing`'s step), and its classes need `container`; the item classes need `item`.
 *
 * API: `./types.ts`.
 */
export declare const WppGrid: import("react").ForwardRefExoticComponent<WppGridProps & import("react").RefAttributes<HTMLWppGridElement>>;
