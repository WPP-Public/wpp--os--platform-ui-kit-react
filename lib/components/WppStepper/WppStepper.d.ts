import type { WppStepperProps } from './types.js';
/**
 * WppStepper - the steps of a task, the current one marked, those done ticked: a row of steps
 * (`horizontal`) or a column (`vertical`) whose steps may hold sub-steps.
 *
 * Figma: `Stepper` (122773:6190), its `orientation` horizontal and vertical, whose steps are
 * `WppStep`'s design. Every `WppStep` inside it, sub-steps too, registers through its context
 * (`context.ts`) and reads its state there, worked out by `steps.ts` afresh on every render, so a
 * change to `completedSteps` or to the steps shows at once.
 *
 * Its steps are a list (each step an item, a step's sub-steps a list of their own), and each tells
 * screen readers its place and state after its label (`locales`).
 *
 * A click on a step reached emits `wppChange` before the step's own `wppStepChange`; with
 * `useDecimalSubSteps` it stops the step's event - both as released, apps' handlers relying on them. Landing on a step with sub-steps moves on to its
 * first sub-step (or back to the step before), through `wppChange`.
 *
 * API: `./types.ts`
 */
export declare const WppStepper: import("react").ForwardRefExoticComponent<WppStepperProps & import("react").RefAttributes<HTMLWppStepperElement>>;
