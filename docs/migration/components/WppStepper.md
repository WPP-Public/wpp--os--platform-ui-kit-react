# WppStepper: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppStepper` alone.

Kit and now: `WppStepper` / `wpp-stepper` (unchanged)

**To do**

- Optional new props: `useResizeObserver` (default `true`; `false` keeps the kit's window-resize measuring for a `%` `stepperWidth`), and `locales` keys `stepPosition`, `substepPosition`, `completed`, `error`, `warning` beside `stepLabel` (the texts each step gives screen readers, English by default; a step's own `locales` win).

**Differences from the kit**

- **Steps are set afresh on every render**: a change to `completedSteps`, or a step added or removed, shows at once. The kit updated them only when `activeStep` or a step's label or description changed, and kept what it had written (a step once last kept no line after it).
- **`useDecimalSubSteps` with `orientation="horizontal"` draws the steps horizontally, sharing the width**; the kit's decimal mode left them vertical.
- **A collapsed step showing its sub-steps' error has a tooltip only when that sub-step has an `iconDescription`**; the kit's (without `useDecimalSubSteps`) showed "undefined". The step's own `error` shows again once its sub-steps close; the kit's dropped it after they first opened.
- **A horizontal stepper with `stepAmount` keeps the current step in view**: `activeStep` is shown from the first render and after any resize or jump, and a step out of view slides in when it takes focus. The "+N" pill is `aria-hidden`; the list gives screen readers every step. The kit's row slid one step per `activeStep` change, so a page opened past the first steps, or a jump of several, left the current step out of view.
- **A vertical stepper with a `%` `stepperWidth` refits its labels whenever its own width changes** (a panel opening, a column resized), through a ResizeObserver; the kit measured only on a window resize.
