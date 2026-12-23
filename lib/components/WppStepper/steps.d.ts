import type { Descendant } from '../../utils/useDescendants.js';
import type { OrientationType, StepChangeEventDetail } from './types.js';
/** What each step shares with its stepper. */
export interface StepItemData {
    substep: boolean;
    error: boolean;
    iconDescription: string | undefined;
    /** Whether the step's `description` slot holds anything. */
    hasDescription: boolean;
}
/** What the stepper sets on one step. */
export interface StepState {
    /** The step's own `substep`, as the stepper read it. */
    substep: boolean;
    index: number;
    step: number | undefined;
    active: boolean;
    completed: boolean;
    completedLine: boolean;
    expanded: boolean;
    displayedStep: boolean;
    error: boolean;
    iconDescription: string | undefined;
    hasDescription: boolean;
    lastStep: boolean;
    /** The last of the stepper's own steps, not a sub-step: the `wpp-last-step` host class. */
    lastMainStep: boolean;
    /** A click on it changes the step: the stepper emits for it (reached, up to the last completed step). */
    reachable: boolean;
    /**
     * Its place, for screen readers: a step's among the steps (`number`
     * as its indicator shows it, of `total`), a sub-step's among its step's sub-steps. `undefined` for a
     * sub-step outside any step.
     */
    place: StepPlace | undefined;
}
/** A step's place: the `number`th of `total` steps, or of its step's sub-steps (`substep`). */
export interface StepPlace {
    substep: boolean;
    number: number;
    total: number;
}
export interface StepsInput {
    items: Array<Descendant<StepItemData>>;
    activeStep: number;
    /** The furthest step reached, never going back. */
    lastCompletedStep: number;
    /** The step the stepper last showed or a click chose: which way an automatic move goes. */
    prevStep: number;
    orientation: OrientationType;
    useDecimalSubSteps: boolean;
}
export interface StepsResult {
    states: StepState[];
    /**
     * What setting the steps emits: landing on a step with sub-steps moves on to its
     * first sub-step (or back to the step before it), through `wppChange`.
     */
    changes: StepChangeEventDetail[];
}
/**
 * Every step's state, worked out from the stepper's props and its steps - derived afresh on every
 * render.
 *
 * The steps are in page order, sub-steps after their step: a sub-step is a step inside another's
 * element.
 */
export declare function computeSteps(input: StepsInput): StepsResult;
