import type { WppPopoverProps } from './types.js';
/**
 * WppPopover - a non-modal dialog that opens from its trigger (the `trigger-element` slot) and holds
 * the default slot's content, with an optional search field or close button and an optional footer
 * (a Clear button, the `actions` slot).
 *
 * The popup is a tippy.js instance with the shared options and plugins (`menuListConfig`), its content
 * rendered into it through a portal and styled by the global popup classes (`global.css`:
 * `.wpp-popover-content`, background/elevated over background/primary, radius/sm, shadow/md - Figma's
 * Popover, 51563:43606). While it is open it follows the trigger in the focus order: Tab on the trigger
 * moves into it, Tab past its end closes it and hands focus back, Escape closes it and hands focus back.
 *
 * API: `./types.ts`
 */
export declare const WppPopover: import("react").ForwardRefExoticComponent<WppPopoverProps & import("react").RefAttributes<HTMLWppPopoverElement>>;
