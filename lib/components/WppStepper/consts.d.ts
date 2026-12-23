import type { StepperLocales } from './types.js';
export declare const STEPPER_ORIENTATIONS: readonly ["vertical", "horizontal"];
/** The limit on a horizontal stepper's steps. */
export declare const MAX_STEPS_COUNT = 8;
/** A vertical stepper's width with no `stepperWidth`: Figma's 158 px (Stepper orientation=vertical, 39039:72106). */
export declare const VERTICAL_STEPPER_WIDTH = "158px";
/**
 * What a vertical step's row keeps beside its label: Figma's 8 px padding each side, the 24 px
 * indicator and its 8 px gap (Step Item, 16621:18444: the label 110 px in a 158 px row).
 */
export declare const LABEL_INSET = 48;
/** The steps' English texts for screen readers, `locales`' defaults. */
export declare const STEPPER_LOCALES_DEFAULTS: Required<StepperLocales>;
