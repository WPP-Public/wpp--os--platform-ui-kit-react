/**
 * The public types of `wpp-inline-edit` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type InlineEditMode = 'read' | 'edit';
export type InlineEditClosePopoverReason = 'apply' | 'cancel' | 'outsideClick';
export type InlineEditLocales = {
    defaultErrorMessage: string;
    /** Accessible name of the icon-only button that confirms the edit. */
    confirmButtonLabel: string;
    /** Accessible name of the icon-only button that cancels the edit. */
    cancelButtonLabel: string;
};
export type InlineEditChangeModeEventDetail = {
    mode: InlineEditMode;
    closePopover: () => void;
    reason?: InlineEditClosePopoverReason;
};
export type InlineEditConfirmDetail = {
    value: string;
    waitUntil: (p: Promise<unknown>) => void;
};
/** The props of `wpp-inline-edit`, all optional — published as `JSX.WppInlineEdit`. */
interface WppInlineEditOwnProps {
    /**
     * tippy.js options for the actions popup (Confirm and Cancel), over the component's own: it opens
     * beside a single-line field (`right-start`) or below a text area (`bottom-start`), 4 px from it.
     * Its `onCreate`, `onShow`, `onHidden` and `onDestroy` are called as well as the component's.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The width of the field in edit mode: any CSS width (`'300px'`, `'100%'`, `'calc(100% - 68px)'`).
     * `'auto'` sets none, so the field takes its container's width. Read mode always fits its text.
     */
    inputWidth?: string;
    /**
     * Texts the component shows. `defaultErrorMessage`: the error tooltip's text when a rejected
     * `waitUntil` promise gives no message (default 'An unexpected error occurred. Please try again.').
     * `confirm` and `cancel`: the names of the Confirm and Cancel buttons (default 'Confirm', 'Cancel').
     */
    locales?: Partial<InlineEditLocales>;
    /**
     * `read`: the value (or the placeholder) as text with an edit icon; a click, Enter or Space asks to
     * edit. `edit`: the `form-element` slot's field. The component never changes it itself: set it
     * from `onWppModeChange`.
     */
    mode?: InlineEditMode;
    /**
     * Fires on Confirm, or Enter in the field, with the current `value` and `waitUntil`: give it a
     * promise (a save request) and the component waits, both buttons disabled. Resolved, it asks for
     * read mode; rejected, it keeps editing and shows the rejection's message in an error tooltip, the
     * field in its error state and Confirm disabled until the value changes. Bubbles.
     */
    onWppConfirm?: (event: WppInlineEditCustomEvent<InlineEditConfirmDetail>) => void;
    /**
     * Fires when the component asks to change `mode`: `edit` on a click (or Enter or Space) in read
     * mode; `read` after a confirmed edit (`reason: 'apply'`), on Cancel (`'cancel'`) or a click
     * outside (`'outsideClick'`) - those two set the field back to its value when the actions opened.
     * `detail.closePopover()` closes the actions.
     */
    onWppModeChange?: (event: WppInlineEditCustomEvent<InlineEditChangeModeEventDetail>) => void;
    /**
     * Shown in read mode, in `--wpp-color-foreground-tertiary`, while `value` is empty. Not the field's own
     * placeholder: give the slotted field one of its own.
     */
    placeholder?: string;
    /**
     * The text shown in read mode, and the `value` in `onWppConfirm`: keep it in step with the field's
     * `onWppChange`. Too long for its width, it is cut with an ellipsis and shown whole in a tooltip.
     */
    value?: string;
}
/**
 * The component's props: its own props (`JSX.WppInlineEdit`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInlineEditProps extends WppInlineEditOwnProps, Omit<WppBaseProps<HTMLWppInlineEditElement>, keyof WppInlineEditOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInlineEdit`). */
interface WppInlineEditElementProps {
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Defines the width of the input field when in active state. Accepts any valid CSS width expression (e.g., "300px", "100%", "calc(100% - 68px)").
     */
    inputWidth?: string;
    /**
     * Indicates locales for the inline-edit component
     */
    locales: Partial<InlineEditLocales>;
    /**
     * Defines the inline edit mode.
     */
    mode: InlineEditMode;
    /**
     * Defines the placeholder for the input field. It is displayed when the input field is empty. The placeholder is visible only in view mode. In edit mode, the input provided by the user will be displayed.
     */
    placeholder?: string;
    /**
     * Defines the value of the editing field.
     */
    value: string;
}
/** The component's ref methods. */
interface WppInlineEditMethods {
    /**
     * Method for closing inline-edit
     */
    closePopover(): Promise<void>;
    /**
     * Method that sets focus on the native input.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppInlineEdit` receives: its `detail`, dispatched on the element. */
export interface WppInlineEditCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInlineEditElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInlineEdit`, this library's `JSX.WppInlineEdit` (`docs/api/README.md` §1). */
        interface WppInlineEdit extends WppInlineEditOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInlineEdit`); `HTMLWppInlineEditElement` extends it. */
        interface WppInlineEdit extends Readonly<WppInlineEditElementProps>, WppInlineEditMethods {
        }
    }
}
declare global {
    /** What a `WppInlineEdit` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInlineEditElement extends WppElement<Components.WppInlineEdit> {
    }
}
export {};
