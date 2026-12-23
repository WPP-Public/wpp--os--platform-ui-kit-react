/** A colour as lottie-web takes it: red, green, blue and alpha, each 0–1. */
export type LottieColor = [number, number, number, number];
/** An artwork token as a CSS value: `var(<token>)`. */
export declare const themeColorValue: (token: string) => string;
/**
 * Resolves theme tokens against `root`. Each colour is read through a hidden probe element, so the
 * browser does the parsing (hex, `rgb()`, named colours and chained `var()` alike), and from the
 * image's own root, where the page's theme is in scope. An undeclared token resolves to the unpainted
 * colour rather than the inherited one. `dispose` removes the probe.
 */
export declare const createTokenResolver: (root: HTMLElement) => {
    resolve: (token: string) => LottieColor;
    dispose: () => void;
};
/**
 * A deep copy of the animation with each fill's and stroke's token name replaced by its colour. A
 * copy, never an edit: the imported module is shared, and the next image built from it needs the names.
 */
export declare const resolveAnimationColors: <Data>(data: Data, resolve: (token: string) => LottieColor) => Data;
