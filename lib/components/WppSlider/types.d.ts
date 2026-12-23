/**
 * The public types of `wpp-slider` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { MaskitoNumberParams } from '@maskito/kit';
export type SliderValue = number[] | number;
export type SliderLabel = string | number;
export type SliderInputValue = string[] | string;
export type SliderTypes = 'single' | 'range' | 'middle-range';
export type SliderRangeType = 'min' | 'max';
export type SliderChangeEventDetail = BaseFormControlEventDetail<SliderValue> & {
    name?: string;
    middleValue?: number;
};
export interface MarkState {
    label?: SliderLabel;
    value: number;
}
export interface DisplayMarkState extends MarkState {
    position?: string;
}
export interface HandleType<T> {
    single: (value: number) => T;
    range: (value: number[]) => T;
    'middle-range': (value: number) => T;
}
export type SliderLabelConfig = LabelConfig;
export type InputWidth = `${number}px` | `${number}ch`;
/**
 * Aria props for the slider.
 *
 * The name is derived from `labelConfig.text`, and these props override it. Each thumb carries its
 * own name (`aria-label`), so a `range` slider's two can be told apart ("Budget, minimum"), which the
 * one visible label, shared by both, cannot do.
 *
 * `labelledby` ids are looked up in the tree that holds the slider (the document, or the shadow root
 * it is rendered in) and their text becomes the name; it takes precedence over `label`. The text is
 * read when the slider renders, so later changes to that element are not picked up.
 */
export type WppSliderAriaProps = AriaProps & {
    /**
     * Accessible name for the control, and the supported way to name a `single` or `middle-range`
     * slider. On a `range` slider prefer `min` and `max`: `label` alone names both thumbs from the
     * same text, which leaves them indistinguishable.
     */
    label?: string;
    /**
     * Accessible name for the lower thumb of a `range` slider.
     * Defaults to the field label followed by the `minimum` locale qualifier.
     */
    min?: Pick<AriaProps, 'label' | 'labelledby'>;
    /**
     * Accessible name for the upper thumb of a `range` slider, and for the single thumb of
     * `single` / `middle-range` sliders.
     * Defaults to the field label, followed by the `maximum` locale qualifier when there are two thumbs.
     */
    max?: Pick<AriaProps, 'label' | 'labelledby'>;
};
export interface SliderLocales {
    /**
     * Qualifier appended to the field label to name the lower thumb of a `range` slider,
     * so the two thumbs are tellable apart. Defaults to 'minimum'.
     */
    minimum?: string;
    /**
     * Qualifier appended to the field label to name the upper thumb of a `range` slider.
     * Defaults to 'maximum'.
     */
    maximum?: string;
    /**
     * Template for the spoken value of a `middle-range` slider, which shows a band rather than one
     * value. `{from}` and `{to}` are replaced with each end — the mark label at that point when there
     * is one, otherwise the number. A plain string rather than a function so it can come from a
     * translation bundle. Defaults to '{from} to {to}'.
     */
    valueRange?: string;
}
/** The props of `wpp-slider`, all optional — published as `JSX.WppSlider`. */
interface WppSliderOwnProps {
    /**
     * The handles' names and other ARIA attributes: `label` (or `labelledby`) names a single or
     * middle-range slider, else `labelConfig.text` does; a range's handles are that name and "minimum"
     * or "maximum" (`locales`), or `min` and `max` name each.
     */
    ariaProps?: WppSliderAriaProps;
    /**
     * A smooth track with no marks on its steps: only the first and last marks are drawn (with `marks`), and `withInput` can add typed fields beside it.
     */
    continuous?: boolean;
    /**
     * Fades the whole slider - label, value, track, marks and fields - to 40% in its enabled colours, and ignores clicks, drags and keys.
     */
    disabled?: boolean;
    /**
     * The width of each typed field (`withInput`), in px or ch: `'68px'` by default, as Figma draws them.
     */
    inputWidth?: InputWidth;
    /**
     * A label above the track (`text`), with an info icon and its tooltip (`icon`, `description`); "(Optional)" follows it unless `required` is set.
     */
    labelConfig?: SliderLabelConfig;
    /**
     * Options of the label's info tooltip (tippy.js: placement, delays...).
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Marks under the track. `true`: one per step, captioned with its value (with `continuous`, the first and last only). An array: those marks, each with its `label`, sorted and kept within `min` and `max`. A click on a mark moves the nearer handle to it.
     */
    marks?: MarkState[] | boolean;
    /**
     * How the typed fields format their numbers (Maskito number options: `prefix`, `postfix`, separators, decimals) - one object for a single slider, two for a range.
     */
    maskOptions?: MaskitoNumberParams | MaskitoNumberParams[];
    /**
     * The texts the slider makes, for translation: a range's handles' qualifiers (`minimum`,
     * `maximum`) and a middle-range's spoken band (`valueRange`, "{from} to {to}").
     */
    locales?: Partial<SliderLocales>;
    /**
     * The largest value. A new `max` moves a single slider's value to it, and limits a range's upper end.
     */
    max?: number;
    /**
     * The smallest value. A new `min` moves a single slider's value to it, and limits a range's lower end.
     */
    min?: number;
    /**
     * The native inputs' `name`, and a single slider's input `id` - the label's target. Also `detail.name` of `wppChange`.
     */
    name?: string;
    /**
     * Fires when focus leaves the slider, or a click lands outside it after a click on its track.
     */
    onWppBlur?: (event: WppSliderCustomEvent<FocusEvent>) => void;
    /**
     * Fires when a drag, a click on the track or a mark, or a typed value changes it: `value` (a number, or two for a range), `name`, and for a middle range its fixed `middleValue`.
     */
    onWppChange?: (event: WppSliderCustomEvent<SliderChangeEventDetail>) => void;
    /**
     * Fires once when focus enters the slider, or its track is clicked.
     */
    onWppFocus?: (event: WppSliderCustomEvent<FocusEvent>) => void;
    /**
     * Marks the native inputs required and drops "(Optional)" from the label.
     */
    required?: boolean;
    /**
     * `md`: 40 px typed fields, captions right under the track. `sm`: 32 px fields, captions 4 px into the track's row.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md';
    /**
     * The interval between values, and between generated marks. A new `step` puts the value back at `min` (a range at `min` and one step above).
     */
    step?: number;
    /**
     * `single`: one handle, filled from the start. `range`: two handles, filled between them, never crossing. `middle-range`: one handle, filled between it and the middle of the scale.
     */
    type?: SliderTypes;
    /**
     * The value: a number, or `[from, to]` for a `range`. The slider's own as the user moves it; a new `value` replaces it.
     */
    value: SliderValue;
    /**
     * Typed fields beside the track (with `continuous` only), showing the value; a typed value is taken when Enter is pressed or the field loses focus, on the step below it.
     */
    withInput?: boolean;
    /**
     * The value shown at the right of the label row, a range's ends joined by a dash.
     */
    withValue?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppSlider`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSliderProps extends WppSliderOwnProps, Omit<WppBaseProps<HTMLWppSliderElement>, keyof WppSliderOwnProps> {
}
/** The own props as the element exposes them (`Components.WppSlider`). */
interface WppSliderElementProps {
    /**
     * Contains the slider `aria-` props. Name a `single` / `middle-range` slider with `label` (or `labelledby`), and the two thumbs of a `range` slider with `min` and `max`. When nothing is set the name falls back to `labelConfig.text`, with a "minimum" / "maximum" qualifier on a range slider's thumbs.
     */
    ariaProps: WppSliderAriaProps;
    /**
     * If the slider is continuous.
     */
    continuous: boolean;
    /**
     * If the slider is disabled.
     */
    disabled: boolean;
    /**
     * Defines the width of the inputs in "px". Same width will apply to both inputs in the range slider. The default value is "68px".
     */
    inputWidth: InputWidth;
    /**
     * Indicates label config
     */
    labelConfig?: SliderLabelConfig;
    /**
     * Tooltip config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Defines the marker values between which users can move the slider.
     */
    marks: MarkState[] | boolean;
    /**
     * Defines the mask options for the inputs.
     */
    maskOptions?: MaskitoNumberParams | MaskitoNumberParams[];
    /**
     * Translations for the strings this component generates itself — the thumb qualifiers and the middle-range value template.
     */
    locales: Partial<SliderLocales>;
    /**
     * Defines the the maximum allowed slider value.
     */
    max: number;
    /**
     * Defines the minimum allowed slider value.
     */
    min: number;
    /**
     * Defines the slider name.
     */
    name?: string;
    /**
     * If the slider is required.
     */
    required: boolean;
    /**
     * Defines the size of the slider.
     */
    size?: 'sm' | 'md';
    /**
     * Defines the interval between slider markers.
     */
    step: number;
    /**
     * Defines the slider type.
     */
    type?: SliderTypes;
    /**
     * Defines the default slider value.
     */
    value: SliderValue;
    /**
     * If the slider has an input field that allows users to enter a value for the slider to display.
     */
    withInput: boolean;
    /**
     * If the slider displays its current value.
     */
    withValue: boolean;
}
/** The component's ref methods. */
interface WppSliderMethods {
    /**
     * Sets focus on native input
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppSlider` receives: its `detail`, dispatched on the element. */
export interface WppSliderCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppSliderElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSlider` (`docs/api/README.md` §1). */
        interface WppSlider extends WppSliderOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSlider`); `HTMLWppSliderElement` extends it. */
        interface WppSlider extends Readonly<WppSliderElementProps>, WppSliderMethods {
        }
    }
}
declare global {
    /** What a `WppSlider` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSliderElement extends WppElement<Components.WppSlider> {
    }
}
export {};
