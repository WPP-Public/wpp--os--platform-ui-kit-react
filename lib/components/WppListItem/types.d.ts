/**
 * The public types of `wpp-list-item` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, ThemeColorValue } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { SelectAutocompleteOption } from '../WppSelectAutocomplete/types.js';
import type { TooltipProps } from '../WppTooltip/types.js';
import type { TypographyType } from '../WppTypography/types.js';
export type ListValue = string | number | SelectAutocompleteOption;
export interface ListItemChangeEventDetail {
    value?: ListValue | SelectAutocompleteOption;
    checked: boolean;
    label?: string;
    isSelectBasedEvent?: boolean;
    isAutocompleteBasedEvent?: boolean;
    target: HTMLElement;
}
export interface ListItemState {
    hover: boolean;
    active: boolean;
}
export interface TooltipConfig {
    leftSlot?: TooltipProps;
    rightSlot?: TooltipProps;
}
export type ContainerStateType = 'hidden' | 'shown' | 'tooltipTrigger';
export type SlotItemNode = {
    type: string;
    props: Record<string, any>;
    children?: SlotItemNode[] | null;
};
export type ListItemProps = {
    label?: string;
    value?: ListValue;
    checked?: boolean;
    active?: boolean;
    selectable?: boolean;
    multiple?: boolean;
    disabled?: boolean;
    highlight?: string;
    containerState?: ContainerStateType;
    isExtended?: boolean;
    tooltipConfig?: TooltipConfig;
    labelTooltipConfig?: DropdownConfig;
    nonInteractive?: boolean;
    checkboxName?: string;
    slots?: SlotItemNode[];
};
/** The props of `wpp-list-item`, all optional — published as `JSX.WppListItem`. */
interface WppListItemOwnProps {
    /**
     * The item is the current one (a menu's chosen entry): a tick shows in an empty right slot, and the row takes no hover or pressed fill. Not `checked`: the row keeps its idle look.
     */
    active?: boolean;
    /**
     * Another type and colour for the `caption` slot's text: `type` a typography type (`'body-xs-base'`), `color` a theme colour (`'var(--wpp-color-foreground-warning)'`), not applied while disabled. The row grows with a taller type.
     */
    captionTypography?: {
        color?: ThemeColorValue;
        type?: TypographyType;
    };
    /**
     * The `name` of the checkbox shown with `multiple`, for a form; default `wpp-list-item-checkbox`.
     */
    checkboxName?: string;
    /**
     * The item is selected: a `--wpp-color-background-brand-subtlest` row with its label, caption and leading icon in `--wpp-color-foreground-brand`, and the checkbox ticked with `multiple`. A click toggles it while `selectable`.
     */
    checked?: boolean;
    /**
     * Set by the list holding the item: `shown` when its dropdown opens (the item measures its label again 100 ms later, for the tooltip), `tooltipTrigger` in a menu opening; `hidden` changes nothing.
     */
    containerState?: ContainerStateType;
    /**
     * No clicks, keys or hover, out of the Tab order: the idle row at `--wpp-opacity-40`, its avatars and tags not dimmed a second time.
     */
    disabled?: boolean;
    /**
     * Text to mark in the label and caption: each match, as one phrase and ignoring case, in bold 800 - not while disabled. The slotted label and caption are replaced by their text.
     */
    highlight?: string;
    /**
     * The item opens more (a sub-menu): a chevron shows in an empty right slot.
     */
    isExtended?: boolean;
    /**
     * The item's label as data - not drawn: the text shown is the `label` slot's.
     */
    label?: string;
    /**
     * Options of the tooltip that shows a cut label whole (tippy.js), over its own: on the right, opened by hovering or focusing the item.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Another type and colour for the `label` slot's text: `type` a typography type (`'body-sm-strong'`), `color` a theme colour (`'var(--wpp-color-foreground-brand)'`), not applied while disabled. The row grows with a taller type.
     */
    labelTypography?: {
        color?: ThemeColorValue;
        type?: TypographyType;
    };
    /**
     * With an `href`, the row is a link (`<a>`) with these `href`, `rel`, `target` and `onClick` (given the browser's click event).
     */
    linkConfig?: {
        href?: string;
        rel?: string;
        target?: string;
        onClick?: (e: PointerEvent) => void;
    };
    /**
     * A checkbox in place of the `left` slot, ticked while `checked`; with `selectable`, a click toggles both.
     */
    multiple?: boolean;
    /**
     * A row that only shows: no hover or pressed fill, no checked look, no event, out of the Tab order.
     */
    nonInteractive?: boolean;
    /**
     * Emitted when the list item was clicked
     */
    onWppChangeListItem?: (event: WppListItemCustomEvent<ListItemChangeEventDetail>) => void;
    /**
     * The root's ARIA role, default `presentation`. A combobox's items take `option` (out of the Tab order: the combobox points at them); a menu's `menuitem` (the menu handles their keys).
     */
    role?: string;
    /**
     * A click, or Enter or Space, toggles `checked` before `onWppChangeListItem`.
     */
    selectable?: boolean;
    /**
     * Tooltips on the `left` and `right` slots: `leftSlot` and `rightSlot`, each a tooltip's props (`text`, `header`, `config` ...).
     */
    tooltipConfig?: TooltipConfig;
    /**
     * The item's value, sent in `onWppChangeListItem`'s `detail`. Not drawn.
     */
    value?: ListValue;
}
/** The `@internal` props: on the element, never in `JSX.WppListItem` — for this library's own components to pass. */
interface WppListItemInternalProps {
    /**
     * If 'true', the component is hidden.
     */
    hidden?: boolean;
    /**
     * If `true`, the checkbox is in indeterminate state. Only applies when `multiple` is true.
     */
    indeterminate?: boolean;
    /**
     * If 'true', the component has dark theme styles applied to it.
     */
    isDarkTheme?: boolean;
    /**
     * If 'true', the component won't have hover effects.
     */
    isLoadingItem?: boolean;
    /**
     * Makes an `option` its listbox's single tab stop, for listboxes whose options take real focus (the W3C APG roving tabindex) instead of being driven through `aria-activedescendant`.
     * @internal - This prop is controlled by Time Picker
     */
    isRovingTabStop?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppListItem`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppListItemProps extends WppListItemOwnProps, WppListItemInternalProps, Omit<WppBaseProps<HTMLWppListItemElement>, keyof WppListItemOwnProps | keyof WppListItemInternalProps> {
}
/** The own props as the element exposes them (`Components.WppListItem`). */
interface WppListItemElementProps {
    /**
     * If the component is active.
     */
    active: boolean;
    /**
     * Custom Typography for caption text
     * @example captionTypography={{ color: var(--wpp-color-foreground-warning), type: 'body-sm-base' }}
     */
    captionTypography?: {
        color?: ThemeColorValue;
        type?: TypographyType;
    };
    /**
     * Value for a name attribute on checkbox input Used in WppSelect component
     */
    checkboxName?: string;
    /**
     * If `true`, the component is checked.
     */
    checked: boolean;
    /**
     * Show if the item list container is visible.
     */
    containerState?: ContainerStateType;
    /**
     * If `true`, the component is disabled
     */
    disabled: boolean;
    /**
     * If 'true', the component is hidden.
     */
    hidden: boolean;
    /**
     * If `true`, it will be used to highlight matching parts of the label or caption text in the component.
     */
    highlight: string;
    /**
     * If `true`, the checkbox is in indeterminate state. Only applies when `multiple` is true.
     */
    indeterminate: boolean;
    /**
     * If 'true', the component has dark theme styles applied to it.
     */
    isDarkTheme?: boolean;
    /**
     * If the component is extended.
     */
    isExtended: boolean;
    /**
     * If 'true', the component won't have hover effects.
     */
    isLoadingItem: boolean;
    /**
     * Makes an `option` its listbox's single tab stop, for listboxes whose options take real focus (the W3C APG roving tabindex) instead of being driven through `aria-activedescendant`.
     * @internal - This prop is controlled by Time Picker
     */
    isRovingTabStop: boolean;
    /**
     * Indicates the label of list item
     */
    label?: string;
    /**
     * Configuration of tooltip's dropdown.
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Custom Typography for label text
     * @example labelTypography={{ color: var(--wpp-color-foreground-brand), type: 'body-sm-base' }}
     */
    labelTypography?: {
        color?: ThemeColorValue;
        type?: TypographyType;
    };
    /**
     * If you pass a href here menu-item will be rendered as a tag. This config allow you to customize link
     */
    linkConfig: {
        href?: string;
        rel?: string;
        target?: string;
        onClick?: (e: PointerEvent) => void;
    };
    /**
     * If `true`, the component is multiple.
     */
    multiple: boolean;
    /**
     * If 'false', the component will have hover/active style states
     */
    nonInteractive: boolean;
    /**
     * Defines the ARIA role of the component. Combobox-style parents (e.g. WppInputSearch) set this to `option` to expose items as options inside a `listbox`. When the role is `option` the item is removed from the tab order, as it is meant to be driven by the combobox via `aria-activedescendant` rather than receiving its own tab stop.
     */
    role: string;
    /**
     * If `true`, the component is selectable.
     */
    selectable: boolean;
    /**
     * Tooltip config for the slots.
     */
    tooltipConfig: TooltipConfig;
    /**
     * Indicates the value of list item
     */
    value?: ListValue;
}
/** The component's ref methods. */
interface WppListItemMethods {
    /**
     * Sets focus on the list-item element.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppListItem` receives: its `detail`, dispatched on the element. */
export interface WppListItemCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppListItemElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppListItem`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppListItem extends WppListItemOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppListItem`); `HTMLWppListItemElement` extends it. */
        interface WppListItem extends Readonly<WppListItemElementProps>, WppListItemMethods {
        }
    }
}
declare global {
    /** What a `WppListItem` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppListItemElement extends WppElement<Components.WppListItem> {
    }
}
export {};
