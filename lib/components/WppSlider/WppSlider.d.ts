import type { WppSliderProps } from './types.js';
/**
 * WppSlider - a value, a range of two values, or a range from the middle of the scale, picked on a
 * track: native range inputs styled as Figma's Slider, with optional marks under it (`marks`), the
 * value shown beside the label (`withValue`) or typed in fields beside it (`withInput`, with
 * `continuous`).
 *
 * `value`, `min` and `max` are its own: a drag, a click on the track or a mark, or a
 * typed value changes `value` and fires `wppChange`; a new `min`, `max` or `step` resets it.
 *
 * API: `./types.ts`
 */
export declare const WppSlider: import("react").ForwardRefExoticComponent<WppSliderProps & import("react").RefAttributes<HTMLWppSliderElement>>;
