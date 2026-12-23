/**
 * The public types of `wpp-stepper` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type OrientationType = 'horizontal' | 'vertical';
export interface StepLocales {
    optional: string;
}
export interface StepChangeEventDetail {
    /**
     * The index of the step that was clicked or navigated to.
     * This is always emitted, whether or not `useDecimalSubSteps` is true.
     */
    index: number | undefined;
    /**
     * The value of the step, which may include decimal sub-steps if `useDecimalSubSteps` is true.
     * This will be emitted when `useDecimalSubSteps` is set to true and represents the current step's value,
     * including any sub-step decimals.
     */
    step?: number;
    /**
     * A flag indicating whether the event was triggered by a sub-step.
     * This helps distinguish between main steps and sub-steps when `useDecimalSubSteps` is enabled.
     * It will be `true` if the event was triggered by a sub-step, otherwise it will be `false` or `undefined`.
     */
    subStep?: boolean;
}
export interface StepperLocales {
    stepLabel: (index: number) => string;
    /** A step's place among the stepper's steps: `Step 2 of 4`. */
    stepPosition?: (step: number, total: number) => string;
    /** A sub-step's place among its step's sub-steps: `Sub-step 1 of 2`. */
    substepPosition?: (substep: number, total: number) => string;
    /** A completed step (the tick, or a sub-step's filled dot). */
    completed?: string;
    /** A step showing the error icon; its `iconDescription`, if any, follows. */
    error?: string;
    /** A step showing the warning icon; its `iconDescription`, if any, follows. */
    warning?: string;
}
/** The props of `wpp-stepper`, all optional — published as `JSX.WppStepper`. */
interface WppStepperOwnProps {
    /**
     * The step shown, by its place among all the steps (sub-steps included), from 1 - with `useDecimalSubSteps`, its number (`2`, or `2.1` for a sub-step). The steps before it are completed; shown a step with sub-steps, the stepper moves on to its first sub-step through `wppChange`.
     */
    activeStep: number;
    /**
     * How many steps are completed, from the first: the step after them is reached too, so a click can choose it. Steps once reached stay reached.
     */
    completedSteps?: number;
    /**
     * The texts each step gives screen readers, in English by default: a step's name without label text (`stepLabel(n)`, `Step 2`), its place (`stepPosition`, `Step 2 of 4`; `substepPosition`, `Sub-step 1 of 2`) and its state (`completed`, `error`, `warning`). A step's own `locales` win over these.
     */
    locales?: Partial<StepperLocales>;
    /**
     * If `useDecimalSubSteps` is true, emits the `step`, `index`, and `substep` properties of the active step. The `step` value may include decimal values to represent sub-steps (e.g., 2.1, 3.2). The `substep` property is a boolean that indicates whether the current step is a sub-step. This ensures both the main step and its sub-steps can be identified and tracked accurately.
     */
    onWppChange?: (event: WppStepperCustomEvent<StepChangeEventDetail>) => void;
    /**
     * `vertical`: the steps in a column, 56 px apart (52 px after a step with a description), each with a row behind its label, a description and sub-steps. `horizontal`: in a row sharing the stepper's width, each title under its indicator.
     */
    orientation?: OrientationType;
    /**
     * Horizontal only: how many steps show at a time, sharing the width. The row slides to keep `activeStep` in view (the last shown, once past them), and a step out of view slides in when it takes focus; a pill at the end counts the steps beyond. `0` shows them all.
     */
    stepAmount?: number;
    /**
     * Vertical only: the stepper's width, in px or % (`'400px'`, `'100%'`), default 158 px. Labels and descriptions longer than the width less 48 px are cut with an ellipsis and shown whole in a tooltip. In %, that width follows the stepper's as its container resizes (`useResizeObserver`).
     */
    stepperWidth?: string;
    /**
     * Numbers each step's sub-steps after it (2.1, 2.2 ...) instead of in one sequence with the steps: `activeStep` and `wppChange`'s `step` take those numbers, and a click on a sub-step adds `subStep: true`.
     */
    useDecimalSubSteps?: boolean;
    /**
     * The stepper follows its own size as it resizes - a horizontal stepper's steps share its width; a vertical one's labels, with a `stepperWidth` in %, fit it. `false`: a horizontal stepper's steps are measured only when `activeStep` or the steps change, and a vertical one's labels only when the window resizes.
     */
    useResizeObserver?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppStepper`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppStepperProps extends WppStepperOwnProps, Omit<WppBaseProps<HTMLWppStepperElement>, keyof WppStepperOwnProps> {
}
/** The own props as the element exposes them (`Components.WppStepper`). */
interface WppStepperElementProps {
    /**
     * Defines the current active step, including support for sub-steps like `3.1`
     */
    activeStep: number;
    /**
     * Defines the amount of the completed steps.
     */
    completedSteps: number;
    /**
     * Locales for accessible step labels. The stepLabel formatter is used when a main step has no label slot text.
     */
    locales: Partial<StepperLocales>;
    /**
     * Defines the stepper orientation.
     */
    orientation: OrientationType;
    /**
     * Defines how many steps can be visible on the screen while the rest are hidden. Use only in the horizontal stepper. If you don't provide a value for this prop, all steps are shown.
     */
    stepAmount: number;
    /**
     * Defines the width of the stepper. Accepts string values in pixels, such as: "400px", or string values in percetages: "100%". Note: This property should be used just for the vertical Stepper.
     */
    stepperWidth: string;
    /**
     * Determines whether sub-steps should be represented as decimal values (e.g., 3.1, 3.2). When set to true, sub-steps will follow a decimal notation, providing clearer differentiation between main steps and their sub-steps. If set to false, sub-steps will use integer notation.
     */
    useDecimalSubSteps: boolean;
    /**
     * By default, the "horizontal" stepper uses ResizeObserver to adjust its dimension on page resize. If set to "false", the stepper won't use the ResizeObserver. Note: the ResizeObserver is used just by the "horziontal" stepper.
     */
    useResizeObserver: boolean;
}
/** The event an `onWpp*` prop of `WppStepper` receives: its `detail`, dispatched on the element. */
export interface WppStepperCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppStepperElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppStepper` (`JSX.WppStepper`, `docs/api/README.md` §1). */
        interface WppStepper extends WppStepperOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppStepper`); `HTMLWppStepperElement` extends it. */
        interface WppStepper extends Readonly<WppStepperElementProps> {
        }
    }
}
declare global {
    /** What a `WppStepper` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppStepperElement extends WppElement<Components.WppStepper> {
    }
}
export {};
