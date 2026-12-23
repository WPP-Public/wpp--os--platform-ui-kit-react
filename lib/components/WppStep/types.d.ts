/**
 * The public types of `wpp-step` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { OrientationType, StepChangeEventDetail, StepperLocales } from '../WppStepper/types.js';
/** The props of `wpp-step`, all optional — published as `JSX.WppStep`. */
interface WppStepOwnProps {
    /**
     * Reached: the indicator's ring `--wpp-color-border-brand` and number `--wpp-color-foreground-brand`, the label `--wpp-color-foreground-primary`, and a click or Enter chooses the step. In a `WppStepper` the stepper sets it.
     */
    active?: boolean;
    /**
     * Done: the indicator filled `--wpp-color-background-brand` with a `--wpp-color-foreground-on-brand` tick (a sub-step's dot filled), and the line to the next step `--wpp-color-border-brand`. In a `WppStepper` the stepper sets it.
     */
    completed?: boolean;
    /**
     * The line to the next step in `--wpp-color-border-brand` although the step is not completed: a step whose sub-steps are under way. In a `WppStepper` the stepper sets it.
     */
    completedLine?: boolean;
    /**
     * An error icon: in a vertical step at the end of its row, in a horizontal one after the title. A vertical step with sub-steps shows their error while they are hidden.
     */
    error?: boolean;
    /**
     * The text of a tooltip on the error or warning icon. Without it the icon has none.
     */
    iconDescription?: string;
    /**
     * The step's place among all the stepper's steps, sub-steps included, from 1: the `index` its `wppStepChange` emits. In a `WppStepper` the stepper sets it.
     */
    index?: number;
    /**
     * The last step: no line after it. In a `WppStepper` the stepper sets it.
     */
    lastStep?: boolean;
    /**
     * The texts the step gives screen readers after its label: its place (`Step 2 of 4`, set only in a `WppStepper`) and its state (`completed`, `error`, `warning`). They win over the stepper's `locales`.
     */
    locales?: Partial<StepperLocales>;
    /**
     * Emitted when the step was selected
     */
    onWppStepChange?: (event: WppStepCustomEvent<StepChangeEventDetail>) => void;
    /**
     * `vertical`: the label beside the indicator, on a 36 px row, the line below. `horizontal`: the title under the indicator, the line to the right. In a `WppStepper` the stepper sets it.
     */
    orientation?: OrientationType;
    /**
     * The number in the indicator (a sub-step shows none, a completed step a tick). In a `WppStepper` the stepper sets it.
     */
    step?: number;
    /**
     * A sub-step of a vertical stepper: a 12 px dot instead of a number, its label XS. Put it in its step's default slot.
     */
    substep?: boolean;
    /**
     * A warning icon after the label - in a vertical step, at the end of its row - in place of an error's.
     */
    warning?: boolean;
    /**
     * Read by nothing: a horizontal step's width is the stepper's, shared by its steps.
     */
    width?: number;
}
/** The `@internal` props: on the element, never in `JSX.WppStep` — for this library's own components to pass. */
interface WppStepInternalProps {
    displayedStep?: boolean;
    expanded?: boolean;
    hasDescription?: boolean;
    lastSubstepStepIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppStep`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppStepProps extends WppStepOwnProps, WppStepInternalProps, Omit<WppBaseProps<HTMLWppStepElement>, keyof WppStepOwnProps | keyof WppStepInternalProps> {
}
/** The own props as the element exposes them (`Components.WppStep`). */
interface WppStepElementProps {
    /**
     * If the current active step is indicated. Do not use this prop in specific steps, as it is automaticly passed from the `Stepper` component.
     */
    active: boolean;
    /**
     * If a specific step is complete. Do not use this prop in specific steps, as it is automaticly passed from the `Stepper` component.
     */
    completed: boolean;
    /**
     * If a step has a substep that must be completed. Do not use this prop in specific steps, as it is automaticly passed from the `Stepper` component.
     */
    completedLine: boolean;
    displayedStep: boolean;
    /**
     * Defines If a step is styled as an error.
     */
    error: boolean;
    expanded: boolean;
    hasDescription: boolean;
    /**
     * Indicates iconDescription when hover on warning or error icons
     */
    iconDescription: string;
    /**
     * Defines the current step index. Do not use this prop in specific steps, as it is automaticly passed from the `Stepper` component.
     */
    index?: number;
    /**
     * If a step is the last step. Do not use this prop in specific steps, as it is automaticly passed from the `Stepper` component.
     */
    lastStep: boolean;
    lastSubstepStepIndex?: number;
    /**
     * The texts the step gives screen readers (`locales`).
     */
    locales: Partial<StepperLocales>;
    /**
     * Defines the step orientation. Do not use this prop in specific steps, as it is automaticly passed from the `Stepper` component.
     */
    orientation: OrientationType;
    /**
     * Defines the current step number. Do not use this prop in specific steps, as it is automaticly passed from the `Stepper` component.
     */
    step?: number;
    /**
     * If a step is a substep.
     */
    substep: boolean;
    /**
     * If `true`, step indicates warning
     */
    warning: boolean;
    /**
     * Defines the step width. This prop is used in horizontal steppers only. When the `stepAmount` prop is used in `Stepper`, this prop is passed automatically.
     */
    width?: number;
}
/** The event an `onWpp*` prop of `WppStep` receives: its `detail`, dispatched on the element. */
export interface WppStepCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppStepElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppStep`, this library's `JSX.WppStep` (`docs/api/README.md` §1). */
        interface WppStep extends WppStepOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppStep`); `HTMLWppStepElement` extends it. */
        interface WppStep extends Readonly<WppStepElementProps> {
        }
    }
}
declare global {
    /** What a `WppStep` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppStepElement extends WppElement<Components.WppStep> {
    }
}
export {};
