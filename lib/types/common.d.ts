/**
 * Shared types and enums, plus the `Z_INDEX` layering constant, exported from the package entry.
 * The popup configs extend tippy.js's `Props`: tippy.js is the library the components
 * position their popups with (`docs/api/README.md` §2.9).
 */
import type { Props, SingleTarget } from 'tippy.js';
export type MessageTypes = 'warning' | 'error' | 'information' | 'success';
export type Placements = 'top' | 'bottom' | 'right' | 'left';
export type HorizontalPlacements = Exclude<Placements, 'top' | 'bottom'>;
export type VerticalPlacements = Exclude<Placements, 'right' | 'left'>;
export type InputMessageTypes = Exclude<MessageTypes, 'information' | 'success'>;
export type BannerTypes = 'warning' | 'information';
export type ListPosition = 'fixed' | 'absolute';
export interface AriaProps {
    label?: string;
    describedby?: string;
    pressed?: boolean;
    labelledby?: string;
    controls?: string;
    expanded?: boolean;
    haspopup?: string;
    tabIndex?: number;
    role?: string;
    hidden?: boolean;
    autocomplete?: string;
    activedescendant?: boolean;
    roleDescription?: string;
    description?: string;
    invalid?: boolean;
}
export interface DropdownConfig extends Partial<Props> {
    triggerElementWidth?: boolean;
    tabIndex?: number;
}
export type TooltipConfig = Partial<Props>;
export interface ListConfigTypes extends Partial<Props> {
    anchor: SingleTarget;
    triggerElementWidth?: boolean;
    showOnCreate?: boolean;
    hideOnEsc?: boolean;
    hideOnPopperBlur?: boolean;
}
export declare enum FOCUS_TYPE {
    MOUSE = "focus",
    TAB = "tab-focus",
    NONE = "idle"
}
/**
 * The layering contract: the `z-index` of each overlay and fixed surface (`docs/api/README.md` §5).
 */
export declare enum Z_INDEX {
    TOOLTIP = 1200,
    TOAST = 1050,
    COLOR_PICKER = 940,
    INPUT_TIME_PICKER = 940,
    INPUT_DATE_PICKER = 940,
    AUTOCOMPLETE = 940,
    MENU_LIST = 940,
    SEARCH = 940,
    POPOVER = 940,
    CONTEXT_MENU = 940,
    MODAL = 930,
    SIDE_MODAL = 920,
    BACKDROP = 910,
    OS_BAR = 900,
    TOP_NAV_STICKY = 860,
    CHAT = 100,
    BANNER = 1
}
export interface HandlePortalAnimation {
    portalRef?: HTMLDivElement;
    animation?: boolean;
    duration?: number | [number, number];
    defaultComponentDuration?: [number, number];
}
export interface BaseFormControlEventDetail<T> {
    readonly value: T | undefined;
}
export interface BooleanFormControlEventDetail<T> extends BaseFormControlEventDetail<T> {
    readonly checked: boolean;
}
export interface InlineMessage {
    readonly message?: string;
    readonly messageType?: 'error' | 'warning';
    readonly maxMessageLength?: number | 'auto';
}
export type Color = `var(--wpp-${string})`;
