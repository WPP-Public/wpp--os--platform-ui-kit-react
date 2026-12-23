/**
 * The public types of `wpp-pill-group` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { PillType, PillValue } from '../WppPill/types.js';
export type PillGroupValue = PillValue | PillValue[];
export type PillGroupChangeEvent = BaseFormControlEventDetail<PillGroupValue> & {
    name?: string;
};
export type PillGroupLabelConfig = LabelConfig;
export type WppPillGroupAriaProps = Pick<AriaProps, 'label' | 'roleDescription'>;
export type PillGroupReorderListEvent = {
    draggedIndex: number;
    toIndex: number;
};
export type PillGroupAnnouncement = (label: string, position: number, total: number) => string;
export interface PillGroupLocaleInterface {
    /** `aria-roledescription` of a `draggable` group. `ariaProps.roleDescription` takes precedence when set. */
    sortableList: string;
    /** Announced when a pill is grabbed with the keyboard (Enter / Space on its drag handle). */
    pillGrabbed: PillGroupAnnouncement;
    /** Announced after a grabbed pill is moved with the arrow keys. */
    pillMoved: PillGroupAnnouncement;
    /** Announced when a grabbed pill is dropped (Enter / Space again, or Tab). */
    pillDropped: PillGroupAnnouncement;
    /** Announced when a move is cancelled with Escape and the pill returns to its original position. */
    moveCancelled: PillGroupAnnouncement;
}
/** The props of `wpp-pill-group`, all optional — published as `JSX.WppPillGroup`. */
interface WppPillGroupOwnProps {
    /**
     * The group's `aria-` props: `label` names it when it has no visible label (`labelConfig`);
     * `roleDescription` a `draggable` group's role (over `locales.sortableList`).
     */
    ariaProps?: WppPillGroupAriaProps;
    /**
     * A label above the pills (`text`, with an optional `description` in an info tooltip), naming the
     * group for screen readers. It ends in "(Optional)" unless `required` is set. No label without `text`.
     */
    labelConfig?: PillGroupLabelConfig;
    /**
     * The tippy.js options of the label's info tooltip (https://atomiks.github.io/tippyjs/v6/all-props/).
     * Default: positioned `fixed`.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The texts screen readers get from a `draggable` group, for translation: its role description
     * (`sortableList`, default "Sortable list") and what it announces as a pill is grabbed, moved,
     * dropped or put back (`pillGrabbed`, `pillMoved`, `pillDropped`, `moveCancelled`, each a function
     * of the pill's label, its position and the number of pills).
     */
    locales?: Partial<PillGroupLocaleInterface>;
    /**
     * Sent back as `name` in every `onWppChange` detail, to tell your groups apart.
     */
    name?: string;
    /**
     * Emitted when the pill group loses focus
     */
    onWppBlur?: (event: WppPillGroupCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when the pill group value changes.
     */
    onWppChange?: (event: WppPillGroupCustomEvent<PillGroupChangeEvent>) => void;
    /**
     * Emitted when the pill group receives focus
     */
    onWppFocus?: (event: WppPillGroupCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when a `draggable` group's pill is to take another's place - dragged over it, or moved with
     * the arrow keys once grabbed by the keyboard (put back with Escape). Move the item at `draggedIndex`
     * to `toIndex` in your list; the pill keeps focus.
     */
    onWppReorderList?: (event: WppPillGroupCustomEvent<PillGroupReorderListEvent>) => void;
    /**
     * Drops "(Optional)" from the label and, in a `single` group, tells screen readers a choice is
     * required. It does not stop an empty selection.
     */
    required?: boolean;
    /**
     * The type of every pill in the group, which wins over the pills' own: `single` selects one value
     * (a radio group: one tab stop, the arrow keys move the selection), `multiple` any number (`value`
     * an array; checkboxes), `display` and `draggable` are not selectable (a list; `draggable` sortable
     * by drag and drop and by keyboard).
     */
    type?: PillType;
    /**
     * The selected value: one pill's `value` (`single`), or an array of them (`multiple`). Once set, it
     * decides which pills are checked, over their own `checked`. A click updates it and fires `onWppChange`.
     */
    value?: PillGroupValue;
}
/**
 * The component's props: its own props (`JSX.WppPillGroup`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppPillGroupProps extends WppPillGroupOwnProps, Omit<WppBaseProps<HTMLWppPillGroupElement>, keyof WppPillGroupOwnProps> {
}
/** The own props as the element exposes them (`Components.WppPillGroup`). */
interface WppPillGroupElementProps {
    /**
     * Contains the pill group `aria-` props. `label` names the group when it has no visible label (`labelConfig`).
     */
    ariaProps: WppPillGroupAriaProps;
    /**
     * Indicates label config
     */
    labelConfig?: PillGroupLabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Indicates locales for the pill group. Holds the `aria-roledescription` of a `draggable` group and the screen reader announcements made while a pill is re-ordered with the keyboard.
     */
    locales: Partial<PillGroupLocaleInterface>;
    /**
     * Defines the pill group name.
     */
    name: string;
    /**
     * If the pill group is required.
     */
    required: boolean;
    /**
     * Indicates the type of the pill group.
     */
    type: PillType;
    /**
     * Defines the pill group value.
     */
    value?: PillGroupValue;
}
/** The event an `onWpp*` prop of `WppPillGroup` receives: its `detail`, dispatched on the element. */
export interface WppPillGroupCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppPillGroupElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppPillGroup` (`docs/api/README.md` §1). */
        interface WppPillGroup extends WppPillGroupOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppPillGroup`); `HTMLWppPillGroupElement` extends it. */
        interface WppPillGroup extends Readonly<WppPillGroupElementProps> {
        }
    }
}
declare global {
    /** What a `WppPillGroup` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppPillGroupElement extends WppElement<Components.WppPillGroup> {
    }
}
export {};
