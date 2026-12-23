import type { WppStepProps } from './types.js';
/**
 * WppStep - one step of a `WppStepper`: its indicator (the number, a tick once completed, a dot for a
 * sub-step), its label and, in a vertical stepper, a description and sub-steps (`WppStep`s with
 * `substep`, in its default slot, shown while it is current).
 *
 * Figma: `.Stepper-HorizontalStepItem` (15547:11158), `.Stepper-VerticalStepItem`
 * (16181:14968) and `.Stepper-VerticalSubStepItem` (16320:14664). Figma's `Selected` is the
 * step shown (`displayedStep`), `Completed` is `completed`, and State `Inactive` a step not reached
 * yet (neither `active` nor `completed`); Idle, Hover and Pressed are a step reached.
 *
 * Inside a stepper the stepper sets its state (`WppStepper/context.ts`), its values winning over the
 * step's own props. A click anywhere on the step asks the stepper first, then emits `wppStepChange`.
 * A step reached is a button too, pressed with Enter or Space, the one shown marked
 * `aria-current="step"`. In a stepper the steps share one tab stop, the arrow keys, Home and End
 * moving between them. It is
 * named by its label ("Step 2" without one, `locales.stepLabel`); its description - then its place
 * and state (`locales`: `Step 2 of 4, completed`) - describe it, the indicator being drawn, not read.
 * In a stepper it is an item of the stepper's list, and its sub-steps a list of their own.
 *
 * A label or description cut by its width shows in full in a tooltip.
 *
 * API: `./types.ts`
 */
export declare const WppStep: import("react").ForwardRefExoticComponent<WppStepProps & import("react").RefAttributes<HTMLWppStepElement>>;
