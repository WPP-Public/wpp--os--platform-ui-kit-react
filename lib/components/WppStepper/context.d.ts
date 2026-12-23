import type { Descendants } from '../../utils/useDescendants.js';
import type { StepItemData, StepState } from './steps.js';
import type { OrientationType, StepperLocales } from './types.js';
/**
 * What a `WppStepper` gives every `WppStep` inside it, sub-steps too: their registration, each
 * one's state, and the calls by which they report a click, focus and the keyboard.
 */
export interface WppStepperContextValue {
    /** The steps, registered by each `WppStep` (`useDescendant`), in page order. */
    descendants: Descendants<StepItemData>;
    /** Each registered step's state (`steps.ts`), by its root element. */
    states: ReadonlyMap<HTMLElement, StepState>;
    orientation: OrientationType;
    /** A horizontal step's width, in px: the stepper's width shared by its steps (or `stepAmount` of them). */
    stepWidth: number | undefined;
    /** A vertical step's row width: the stepper's own (`stepperWidth`, default 158 px). */
    rowWidth: string;
    /** The width of a vertical step's label and description, in px. */
    labelWidth: number;
    /** The stepper's `locales`, under each step's own. */
    locales: Partial<StepperLocales>;
    /**
     * Called by a step when it is clicked or pressed, before its own `wppStepChange`: the stepper emits
     * `wppChange` for a step reached. `stop` - with `useDecimalSubSteps` the stepper stops the step's
     * event there, so the step emits nothing.
     */
    select(element: HTMLElement): {
        stop: boolean;
    };
    /** Called by a step when it takes focus: a horizontal stepper with `stepAmount` slides it into view, and it becomes the tab stop. */
    reveal(element: HTMLElement): void;
    /**
     * The stepper's one tab stop, a step's root (a roving tabindex): the step last focused,
     * else the current one, else the first reachable one.
     */
    tabStop: HTMLElement | null;
    /** Called by a step on an arrow key, Home or End: focuses the step that way, if any. */
    navigate(element: HTMLElement, to: 'previous' | 'next' | 'first' | 'last'): void;
}
/** `undefined` outside a stepper: a step alone keeps its own props. */
export declare const StepperContext: import("react").Context<WppStepperContextValue | undefined>;
