import type { Descendants } from '../../utils/useDescendants.js';
import type { PillChangeEventDetail, PillType, PillValue } from '../WppPill/types.js';
import type { PillGroupValue } from './types.js';
/** What each pill shares with its group (`useDescendant`). */
export interface PillGroupItemData {
    value: PillValue | undefined;
    disabled: boolean;
    removable: boolean;
    label: string | undefined;
}
/** A pill whose drag icon takes focus once the app has re-rendered the reordered pills. */
export interface PillFocusRequest {
    value: PillValue | undefined;
    withFocusRing: boolean;
}
/**
 * What a `WppPillGroup` gives the pills inside it: their `type`, `checked`, role and tab
 * index, and the calls a pill makes when it is clicked or removed.
 */
export interface WppPillGroupContextValue {
    /** The group's pills, in page order. */
    descendants: Descendants<PillGroupItemData>;
    /** The group's `type`, which every pill in it takes. */
    type: PillType;
    /**
     * The group's value: a pill whose value is in it (or is it) is checked, the others are not.
     * `undefined` while the group has none: each pill keeps its own `checked`.
     */
    value: PillGroupValue | undefined;
    /** A `single` group's one tab stop, its root (a roving `tabIndex`); `null` in any other group. */
    tabStop: HTMLElement | null;
    /** The value of the pill a `draggable` group holds grabbed by the keyboard (`data-grabbed`), if any. */
    grabbedValue: PillValue | undefined;
    /** The pill whose drag icon takes focus after the next re-render, if any; the pill clears it as it does. */
    focusRequest: PillFocusRequest | undefined;
    /** Called by the pill that took the requested focus. */
    focusRequestDone(): void;
    /** Called by a pill when it is clicked (or Space pressed), with its `wppClick` detail. */
    select(detail: PillChangeEventDetail): void;
    /** Called by a pill when its remove icon is pressed, with the event `wppClose` carries. */
    closed(pill: HTMLElement, event: Event): void;
}
/** `undefined` outside a group: a pill alone keeps its own `type` and `checked`. */
export declare const PillGroupContext: import("react").Context<WppPillGroupContextValue | undefined>;
