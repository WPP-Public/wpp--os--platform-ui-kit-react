import type { WppLabelProps } from './types.js';
/**
 * WppLabel - the label of a form field: its text, an optional "(Optional)" and an info icon with a
 * tooltip. The internal `wpp-internal-label` registry entry is built here, not on its own
 * (`docs/api/build-notes.md`).
 *
 * The `<label>` carries no `aria-label`: ARIA prohibits `aria-label` on an element with no role,
 * and browsers differ on whether a control's name reads it (axe reports it as
 * `aria-prohibited-attr`, to review). The `<label for>` names the control from its whole content
 * ("Label (Optional)", with the icon's "Show info"); a control that wants the text alone sets
 * `aria-label` to `config.text` on itself, as `WppCheckbox` and `WppToggle` do.
 *
 * API: `./types.ts`
 */
export declare const WppLabel: import("react").ForwardRefExoticComponent<WppLabelProps & import("react").RefAttributes<HTMLWppLabelElement>>;
