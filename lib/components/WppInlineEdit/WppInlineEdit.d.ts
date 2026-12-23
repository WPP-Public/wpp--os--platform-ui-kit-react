import type { WppInlineEditProps } from './types.js';
/**
 * WppInlineEdit - a value shown as text that the user edits in place: in read mode the text with an
 * edit icon; in edit mode the app's field (the `form-element` slot) with Confirm and Cancel beside
 * it, in a popover (WppPopover, its `inline-edit-popover` class: background/inverse, shadow/md).
 *
 * The app owns `mode` and `value`: the component asks for a change with `wppModeChange` and reports
 * a confirm with `wppConfirm`, whose `waitUntil` it waits for. A rejected wait shows the error - the
 * field in its error state, an error tooltip over it - the field's error coming from a prop given to
 * it here (`helperTextType`): elements' props are read-only (`docs/api/README.md` section 2.7).
 *
 * API: `./types.ts`
 */
export declare const WppInlineEdit: import("react").ForwardRefExoticComponent<WppInlineEditProps & import("react").RefAttributes<HTMLWppInlineEditElement>>;
