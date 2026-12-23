/** Every `size`, checked against the prop's type both ways — the story's options, the tests' loop. */
export declare const SPINNER_SIZES: readonly ["sm", "md", "lg"];
/**
 * Spinner geometry per size, in px — the single source for it. `center` sets the circle's
 * `cx`/`cy` and the SVG's size (`2 × center`: 14 / 32 / 64px); `radius` sets `r`. The stroke
 * width and the dash animation are in `WppSpinner.module.scss`, which also overrides sm and md
 * with Figma's larger rings (16 / 36px).
 */
export declare const SPINNER_GEOMETRY: {
    readonly sm: {
        readonly center: 7;
        readonly radius: 6;
    };
    readonly md: {
        readonly center: 16;
        readonly radius: 14;
    };
    readonly lg: {
        readonly center: 32;
        readonly radius: 29;
    };
};
/**
 * How long a labelled spinner waits, after its empty live region is in the DOM, before it
 * inserts the label text. Screen readers announce a live region's text when it CHANGES; text
 * that is already there when the region appears is often not announced (notably by NVDA and
 * JAWS). Inserting it a moment later makes the announcement reliable.
 */
export declare const ANNOUNCE_DELAY_MS = 100;
