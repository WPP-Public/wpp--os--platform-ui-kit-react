/**
 * The public types of `wpp-pill` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type PillValue = string | number;
export type PillType = 'multiple' | 'single' | 'display' | 'draggable';
export type PillState = 'hover' | 'active';
export type PillTabElements = 'wrapper' | 'icon-close' | 'icon-draggable';
export interface PillChangeEventDetail {
    value: PillValue;
    checked: boolean;
}
export interface PillLocaleInterface {
    /**
     * Accessible name of the close icon button, rendered for `removable` pills. `{label}` is replaced with the pill's
     * `label`, so each close button names the pill it removes.
     */
    removePillLabel: string;
    /** Accessible name of the drag icon button, rendered for `draggable` pills. */
    dragPillLabel: string;
    /** `aria-roledescription` of a `draggable` pill. `ariaProps.roleDescription` takes precedence when set. */
    draggablePillRoleDescription: string;
}
/** The props of `wpp-pill`, all optional — published as `JSX.WppPill`. */
interface WppPillOwnProps {
    /**
     * ARIA attributes for the pill itself: `label`, `labelledby` and `describedby` name and describe it
     * (a selectable pill is named by its label otherwise); `role` makes a `display` or `draggable` pill
     * that role (a pill group makes them list items); `roleDescription` a draggable list item's
     * (over `locales.draggablePillRoleDescription`); `tabIndex` its tab index (a `single` group's one
     * tab stop).
     */
    ariaProps?: AriaProps;
    /**
     * Selects a `single` or `multiple` pill: a `--wpp-color-background-brand-subtlest` fill, a
     * `--wpp-color-border-brand` border and `--wpp-color-foreground-brand` medium-weight text, plus a tick
     * after the label for `multiple`. A selected `single` pill ignores the pointer.
     * The pill never changes it itself: set it from `onWppClick` (a pill group does this for its pills).
     * No effect on `display` and `draggable` pills.
     */
    checked?: boolean;
    /**
     * Fades the whole pill to `--wpp-opacity-40` (a slotted avatar or logo to 50 % of that) and takes it
     * out of the tab order; screen readers announce it as dimmed. It fires no events.
     */
    disabled?: boolean;
    /**
     * The text in the pill, on one line: cut with an ellipsis when it does not fit, and then shown
     * whole in a tooltip on hover (`showTooltipOnTruncate`). Without it, the default slot shows instead.
     */
    label?: string;
    /**
     * The `name` of the pill's hidden native checkbox, for your own code. Not its accessible name.
     */
    name?: string;
    /**
     * Emitted when the pill loses focus.
     */
    onWppBlur?: (event: WppPillCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when the selected state changes.
     */
    onWppClick?: (event: WppPillCustomEvent<PillChangeEventDetail>) => void;
    /**
     * Emitted when the close icon clicked
     */
    onWppClose?: (event: WppPillCustomEvent<MouseEvent>) => void;
    /**
     * Emitted when the drag icon pressed
     */
    onWppDragPress?: (event: WppPillCustomEvent<MouseEvent>) => void;
    /**
     * Emitted when the pill is in focus.
     */
    onWppFocus?: (event: WppPillCustomEvent<FocusEvent>) => void;
    /**
     * The texts screen readers get, for translation: the remove icon's name (`removePillLabel`,
     * default "Remove {label}", `{label}` replaced by the pill's `label`), the drag icon's
     * (`dragPillLabel`, "Drag pill") and a draggable list item's role (`draggablePillRoleDescription`,
     * "Draggable pill").
     */
    locales?: Partial<PillLocaleInterface>;
    /**
     * Adds a 20 px cross after the label of a `display` or `draggable` pill: a button that fires
     * `onWppClose` on click, Enter or Space. No effect on `single` and `multiple` pills.
     */
    removable?: boolean;
    /**
     * Shows the whole `label` in a tooltip on hover when it is cut. Turn it off to show only the
     * ellipsis.
     */
    showTooltipOnTruncate?: true;
    /**
     * `single`: a radio for screen readers; `multiple`: a checkbox, with a tick when selected - each
     * toggled by click or Space (`onWppClick`). `display`: a static chip, with an optional remove icon.
     * `draggable`: a chip with a drag handle before the label (`onWppDragPress`), reorderable in a pill
     * group. In a pill group, the group's type wins.
     */
    type?: PillType;
    /**
     * The value `onWppClick` reports, to tell the pills apart.
     */
    value?: PillValue;
}
/**
 * The component's props: its own props (`JSX.WppPill`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppPillProps extends WppPillOwnProps, Omit<WppBaseProps<HTMLWppPillElement>, keyof WppPillOwnProps> {
}
/** The own props as the element exposes them (`Components.WppPill`). */
interface WppPillElementProps {
    /**
     * Contains the pill `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If the pill is selected.
     */
    checked: boolean;
    /**
     * If the pill is disabled.
     */
    disabled: boolean;
    /**
     * Defines the pill label.
     */
    label?: string;
    /**
     * Defines the pill name.
     */
    name?: string;
    /**
     * Indicates locales for the pill. Holds the accessible names of the close and drag icon buttons and the `aria-roledescription` of a `draggable` pill.
     */
    locales: Partial<PillLocaleInterface>;
    /**
     * If `true`, the pill has close icon button Note: This is applicable only for `type="display"` or `type="draggable"`.
     */
    removable: boolean;
    /**
     * If set, the tooltip will be shown when the text is truncated.
     */
    showTooltipOnTruncate: true;
    /**
     * Defines the pill type.
     */
    type: PillType;
    /**
     * Defines the pill value.
     */
    value: PillValue;
}
/** The component's ref methods. */
interface WppPillMethods {
    /**
     * Method that sets focus on the native button.
     */
    setFocus(): Promise<void>;
    /**
     * Method that sets focus on the drag icon button. Used by the pill group to restore focus after the pills are re-ordered. `withFocusRing` shows the keyboard focus ring (keyboard re-ordering); pass `false` after a mouse drag.
     */
    setFocusDragIcon(withFocusRing?: boolean): Promise<void>;
    /**
     * Moves keyboard focus to the pill's remove icon and paints its focus ring.  The ring is a `tab-focus` class this component only sets from its own Tab keyup, so a parent that re-homes focus here with a plain `focus()` moves focus invisibly (WCAG 2.4.7). Parents that take focus off a removed neighbouring pill should call this instead. No-op when the pill has no remove icon to focus.
     */
    setRemoveIconFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppPill` receives: its `detail`, dispatched on the element. */
export interface WppPillCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppPillElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppPill`, this library's `JSX.WppPill` (`docs/api/README.md` §1). */
        interface WppPill extends WppPillOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppPill`); `HTMLWppPillElement` extends it. */
        interface WppPill extends Readonly<WppPillElementProps>, WppPillMethods {
        }
    }
}
declare global {
    /** What a `WppPill` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppPillElement extends WppElement<Components.WppPill> {
    }
}
export {};
