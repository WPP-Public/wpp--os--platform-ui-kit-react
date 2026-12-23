# WppStep: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppStep` alone.

Kit and now: `WppStep` / `wpp-step` (unchanged)

**To do**

- Optional new props: `locales` (`StepperLocales`: `stepLabel`, `stepPosition`, `substepPosition`, `completed`, `error`, `warning`), the texts the step gives screen readers, English by default, winning over its stepper's.

**Differences from the kit**

- **A reached `WppStep` is a `button`** (Enter or Space presses it) inside its stepper's `listitem`; the kit's step was the focusable list item itself, which screen readers did not announce as pressable.
- **A `WppStep` tells screen readers its place and state**: named by its label, described by its description, then e.g. `Step 2 of 4, completed`, `Sub-step 1 of 2`, `error, <iconDescription>`. The kit's said nothing of a completed, error or warning state, nor anything for a sub-step.
- **Hidden sub-steps are hidden from everyone**: while their step is not current they are `visibility: hidden`, out of reach of the pointer, the keyboard and screen readers; the kit's were only transparent, still read out and still taking clicks over the steps below.
- **A cut label's focus tooltip opens for keyboard focus only**: a reached step whose label or description is cut shows them whole in a tooltip when the keyboard focuses it; the kit's opened it on a click's focus too.
- **A vertical `WppStep` outside a `WppStepper` is 158 px wide**; the kit's shrank to nothing.
- **A vertical step with a description is 56 px tall**, as one without; the kit's was 58 px.

**Props kept that do nothing**: `width` (read by nothing, as in the kit: a horizontal step's width is the stepper's).
