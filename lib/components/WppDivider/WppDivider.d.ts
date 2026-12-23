import type { WppDividerProps } from './types.js';
/**
 * WppDivider — a thin horizontal or vertical separator.
 *
 * Renders as a `role="separator"` with `aria-orientation` so assistive technology announces it
 * correctly. No slots, no events, no ref methods — just two boolean props.
 *
 * Behaviour note: `resizable` changes the look only - a thicker, darker line and a resize cursor on
 * hover. Dragging it resizes nothing: there is no drag resize logic, as released.
 *
 * API: `./types.ts`.
 */
export declare const WppDivider: import("react").ForwardRefExoticComponent<WppDividerProps & import("react").RefAttributes<HTMLWppDividerElement>>;
