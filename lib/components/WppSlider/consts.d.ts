/**
 * `wpp-slider`'s constants: the tuples its story and tests use, and its input helpers.
 */
import type { MaskitoNumberParams } from '@maskito/kit';
import type { InputWidth, SliderLocales, SliderRangeType, SliderTypes, WppSliderProps } from './types.js';
/** Every `type`, checked against its type both ways - the story's options, the tests' loop. */
export declare const SLIDER_TYPES: readonly ["single", "range", "middle-range"];
/** Every `size`, as above. */
export declare const SLIDER_SIZES: readonly ["md", "sm"];
/** The inputs' width when `inputWidth` is not set. */
export declare const DEFAULT_INPUT_WIDTH: InputWidth;
/** The inputs' number mask: a dot, no thousands, as many decimals as `step` has. */
export declare const getDefaultMaskOptions: (step: number) => MaskitoNumberParams;
/** The number an input's masked text holds: its prefix, postfix and separators removed, its minus sign its sign; `0` if none. */
export declare const parseMaskedInput: (input: string, options: MaskitoNumberParams) => number;
/** An input's own mask options: `maskOptions` itself for a single slider, its first or second for a range. */
export declare const getMaskOptionsForInput: (type: SliderTypes | undefined, input: SliderRangeType | undefined, maskOptions: WppSliderProps["maskOptions"]) => MaskitoNumberParams;
/** The default texts: a range's handles' qualifiers and a middle-range's spoken band, `locales` over them. */
export declare const SLIDER_LOCALES_DEFAULTS: Required<SliderLocales>;
