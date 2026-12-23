import { Z_INDEX } from '../../types/index.js';
/** Every `theme`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const TOOLTIP_THEMES: readonly ["dark", "light"];
/** Every `wordBreak`, checked against the prop's type both ways. */
export declare const TOOLTIP_WORD_BREAKS: readonly ["break-word", "break-all", "auto-phrase"];
/**
 * The tooltip defaults, which an app's `config` overrides. No arrow-padding modifier: the component's
 * own `popperOptions` would replace it, so it would never reach tippy.
 */
export declare const TOOLTIP_CONFIG: {
    placement: "top";
    offset: [number, number];
    trigger: string;
    zIndex: Z_INDEX;
    appendTo: () => HTMLElement;
};
/** Show and hide durations and delays, in ms - fixed, whatever `config` says. */
export declare const TOOLTIP_DURATION: [number, number];
export declare const TOOLTIP_DELAY: [number, number];
/** The widest an `auto`-width popup grows. */
export declare const TOOLTIP_MAX_WIDTH = "350px";
/** The arrow: Figma's 8 x 4 px "Pointer" vector, pointing up (the arrow styles in `global.css` turn it). */
export declare const ARROW_PATH = "M3.29289 0.707106C3.68342 0.316582 4.31658 0.316583 4.70711 0.707107L8 4L0 4L3.29289 0.707106Z";
