/** Every `direction`, checked against the type both ways - the story's options, the tests' loop. */
export declare const GRID_DIRECTIONS: readonly ["row", "row-reverse", "column", "column-reverse"];
/** Every `justifyContent`, checked against the type both ways - the story's options, the tests' loop. */
export declare const GRID_JUSTIFY_CONTENTS: readonly ["flex-start", "center", "flex-end", "space-between", "space-around"];
/** Every `alignItems`, checked against the type both ways - the story's options, the tests' loop. */
export declare const GRID_ALIGN_ITEMS: readonly ["normal", "flex-start", "center", "flex-end", "baseline"];
/**
 * Every `rowSpacing` / `columnSpacing` step (`RangeOf<24>`), checked against the type both ways.
 * 0 sets no spacing class (`!!rowSpacing`).
 */
export declare const GRID_SPACINGS: readonly [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
/**
 * Every item size (`all`, `sm`, `md`, `lg`, `xl`, `xxl`): a number of 24ths, `'auto'` or `true`, checked
 * against the type both ways. 0 sets no size class (`!size`).
 */
export declare const GRID_SIZES: readonly [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, "auto", true];
/**
 * The item size props, in the order the item classes are built from them, each with the window
 * width its numbers apply from (`all`: every width) - the stylesheet's media queries.
 */
export declare const GRID_BREAKPOINTS: readonly [{
    readonly prop: "sm";
    readonly minWidth: 1280;
}, {
    readonly prop: "md";
    readonly minWidth: 1366;
}, {
    readonly prop: "lg";
    readonly minWidth: 1440;
}, {
    readonly prop: "xl";
    readonly minWidth: 1920;
}, {
    readonly prop: "xxl";
    readonly minWidth: 2220;
}, {
    readonly prop: "all";
    readonly minWidth: 0;
}];
