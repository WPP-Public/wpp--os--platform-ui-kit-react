import type { WppTooltipProps } from './types.js';
/**
 * WppTooltip - a short message shown in a popup next to its anchor (the default slot) while the anchor
 * is hovered or has keyboard focus.
 *
 * The popup is a tippy.js instance made with its options and plugins (`menuListConfig`), its
 * content rendered into it through a portal: the tooltip's box (header, text, value, an
 * error or warning icon) or, with `config.allowHTML`, the `tooltip-content` slot. The anchor is the
 * slot's first element - or, when it holds only text, the anchor box itself.
 *
 * API: `./types.ts`
 */
export declare const WppTooltip: import("react").ForwardRefExoticComponent<WppTooltipProps & import("react").RefAttributes<HTMLWppTooltipElement>>;
