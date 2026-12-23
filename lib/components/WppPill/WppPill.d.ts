import type { WppPillProps } from './types.js';
/**
 * WppPill - a compact chip: a selectable filter (`single`, `multiple`), a static value (`display`)
 * or a reorderable one (`draggable`), optionally removable.
 *
 * Built as Figma 5.0's Pill (121829:3730) and its parts, with these semantics: a `single` pill is a radio, a
 * `multiple` one a checkbox - its root the tab stop, a click or Space reporting the change
 * (`wppClick`), the app (or a pill group) setting `checked`. Display and draggable pills are no widget
 * (`presentation`, a pill group's list items): their remove and drag icons are their own buttons and
 * tab stops. A draggable pill is natively draggable, and its group reorders it by keyboard too.
 *
 * A label that does not fit is cut with an ellipsis and shown whole in a WppTooltip: cut by width,
 * which a ResizeObserver on the label re-checks (debounced) whenever its box changes. The tooltip
 * shows on the pill's keyboard focus too.
 *
 * API: `./types.ts`
 */
export declare const WppPill: import("react").ForwardRefExoticComponent<WppPillProps & import("react").RefAttributes<HTMLWppPillElement>>;
