/**
 * The public types of `wpp-select` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BaseFormControlEventDetail, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { InputTypes, MaskOptions } from '../WppInput/types.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { ContainerStateType, ListValue, TooltipConfig } from '../WppListItem/types.js';
export type SelectOption = Record<string, any>;
export interface SelectDefaultOption extends SelectOption {
    id: SelectOptionId;
    label: string;
}
export type SelectOptionId = string | number;
export type GetSelectOptionIdHandler = (item: SelectOption) => SelectOptionId;
export type GetSelectOptionLabelHandler = (item: SelectOption) => string;
export type SelectValue = any | number | null | SelectOption;
export type SelectChangeEventDetail = (BaseFormControlEventDetail<SelectValue[] | SelectValue> & {
    name?: string;
}) | (CombinedSelectControl<SelectValue[] | SelectValue> & {
    name?: string;
});
export type SelectTypes = 'single' | 'multiple' | 'combined';
export type SelectSize = 'md' | 'sm';
export type SelectTabElements = 'input' | 'listItem';
export interface CombinedSelectControl<T> {
    readonly value: T;
    readonly inputValue: string;
}
export interface SelectOptionChangeEventDetail {
    value: SelectValue;
    label: string;
    target: HTMLElement;
}
export interface SelectLocaleInterface {
    emptyText?: string;
    clearAllText?: string;
    selectAllText?: string;
    searchInputPlaceholder?: string;
    selectAriaLabel?: string;
    optionsAriaLabel?: string;
    showFullSelectedText?: string;
    allSelectedText?: string;
    selectLabel?: string;
    loadingText?: string;
    clearText?: string;
    applyText?: string;
}
export type SelectLabelConfig = LabelConfig;
export interface SelectChangeEventDetails {
    value: SelectValue;
    name?: string;
    inputValue?: string;
    selectedItems?: ListItemInterface[];
}
export interface ListItemInterface {
    label: string;
    id?: string | number;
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
    slots?: any[];
    hidden?: boolean;
    hasBeenInternallyDisabled?: boolean | null;
    [key: string]: any;
}
/** The props of `wpp-select`, all optional — published as `JSX.WppSelect`. */
interface WppSelectOwnProps {
    /**
     * ARIA attributes: `label` names the field for screen readers (on its hidden input; a text select's button); a text select also takes `role`.
     */
    ariaProps?: AriaProps;
    /**
     * Opens the list on load - only the first select on the page asking for it.
     */
    autoFocus?: boolean;
    /**
     * Keeps what was typed in the search field when the list closes, so the next opening shows the same filtered items.
     */
    consistentSearch?: boolean;
    /**
     * Disables the select: the whole component - label, field and message - fades to 40% in its enabled colours; it neither opens nor takes focus.
     */
    disabled?: boolean;
    /**
     * For a custom single select: the text shown in the field, in place of the chosen item's label. With it, the field opens no list of its own.
     */
    displayValue?: string;
    /**
     * Options of the list's popup (tippy.js: placement, offset, `onShow`...), over the select's own.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The list's width: `'auto'`, the field's width; any other, that many pixels, never narrower than the field.
     */
    dropdownWidth?: 'auto' | string;
    /**
     * Keeps the first `list` given: later lists are ignored.
     */
    enableStaticOptions?: boolean;
    /**
     * For items whose `value` is an object: returns the key that tells them apart.
     */
    getItemKey?: (value: ListValue) => string | number | undefined;
    /**
     * For a `combined` select: the typed field's `type`.
     */
    inputType?: InputTypes;
    /**
     * For a `combined` select: the typed field's value. The select's own as the user types; a new `inputValue` replaces it.
     */
    inputValue?: string;
    /**
     * For a custom single select: turns the chevron up, as when a list is open.
     */
    isDropdownOpen?: boolean;
    /**
     * A label above the field (`text`), with an info icon and its tooltip (`icon`, `description`); "(Optional)" follows it unless `required` is set.
     */
    labelConfig?: SelectLabelConfig;
    /**
     * Options of the label's info tooltip (tippy.js: placement, delays...).
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The items to choose from, each with its `label` and `value`; also `disabled`, `id`, `slots` (elements beside its label) and any `WppListItem` prop.
     */
    list?: ListItemInterface[];
    /**
     * Shows a spinner and the loading text in the list in place of its items, and disables the multiple select's footer buttons.
     */
    loading?: boolean;
    /**
     * The texts it shows, each replacing the English default: `emptyText`, `loadingText`, `searchInputPlaceholder`, `selectAllText`, `allSelectedText`, `selectLabel`, `clearText`, `clearAllText`, `applyText`; `selectAriaLabel` and `optionsAriaLabel`, the field's and its list's names when nothing else names them (`showFullSelectedText` is taken, not used).
     */
    locales?: Partial<SelectLocaleInterface>;
    /**
     * For a `combined` select: the typed field's mask, as `WppInput`'s.
     */
    maskOptions?: MaskOptions;
    /**
     * For a multiple select: how many chosen labels the field shows, the rest counted (`Car, House, +2`).
     */
    maxItemsToDisplay?: number;
    /**
     * The length past which `helperText` is cut, shown whole in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * For a multiple select: the most items that can be chosen; past it, the others are disabled and Select all is hidden.
     */
    maximumSelectedItems?: number;
    /**
     * A message under the field, as an inline message of `helperTextType` - or, with `helperTextInTooltip`, in a tooltip on the field.
     */
    helperText?: string;
    /**
     * Shows an `error` or `warning` `helperText` in a tooltip on the field, in place of under it.
     */
    helperTextInTooltip?: boolean;
    /**
     * `error` or `warning`: the field's border turns `--wpp-color-border-negative` or `--wpp-color-border-warning`, with or without a `helperText`.
     */
    helperTextType?: InputMessageTypes;
    /**
     * The hidden input's `name`, and a single select's `id` - the label's target. Also `detail.name` of `wppChange`.
     */
    name?: string;
    /**
     * Fires when Apply in a multiple select's footer is clicked (`withFolder`, `showSelectAllOption`); the list closes.
     */
    onWppApply?: (event: WppSelectCustomEvent<void>) => void;
    /**
     * Fires when focus leaves the select, and as its list closes (with no `detail` then).
     */
    onWppBlur?: (event: WppSelectCustomEvent<FocusEvent>) => void;
    /**
     * Fires when the user chooses: `value`, `selectedItems`, `name`, and the search text (`inputValue`) when the list searches; for a `combined` select, also when its field is typed in, with `inputValue`.
     */
    onWppChange?: (event: WppSelectCustomEvent<SelectChangeEventDetails>) => void;
    /**
     * Fires when focus enters the field: the browser's `focus` event.
     */
    onWppFocus?: (event: WppSelectCustomEvent<FocusEvent>) => void;
    /**
     * The text the field shows while nothing is chosen; a `combined` select's typed field's placeholder too.
     */
    placeholder?: string;
    /**
     * Marks the hidden input required and drops "(Optional)" from the label.
     */
    required?: boolean;
    /**
     * For a single select: scrolls the chosen item into view as the list opens.
     */
    scrollSelectedItemIntoView?: boolean;
    /**
     * For a multiple select: a "Select all (N)" checkbox and divider at the top of the list, with the chosen items pinned under it. Off, the footer (`withFolder`) offers Select All and Clear in place of Clear and Apply.
     */
    showSelectAllOption?: boolean;
    /**
     * For a multiple select: the field reads "All selected" once every item is chosen, in place of their labels.
     */
    showSelectAllText?: boolean;
    /**
     * `md`: a 40 px field. `sm`: 32 px.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: SelectSize;
    /**
     * Options of the tooltip showing a cut or tooltip `helperText` (tippy.js).
     */
    tooltipConfig?: DropdownConfig;
    /**
     * For a text select: cuts a value too long for its width, shown whole in a tooltip.
     */
    truncate?: boolean;
    /**
     * `single`: one value, the list closing on a choice. `multiple`: several, each item a checkbox; `value` is an array. `combined`: a single select joined to a typed field.
     */
    type?: SelectTypes;
    /**
     * The chosen item's `value` - an array of them for a `multiple` select. The select's own as the user chooses; a new `value` replaces it.
     */
    value?: SelectValue | SelectValue[];
    /**
     * For a multiple select: a footer under the list - Clear and Apply with `showSelectAllOption`, else Select All and Clear.
     */
    withFolder?: boolean;
    /**
     * A search field at the top of the list, filtering it and highlighting the match. `'auto'`, the default: from ten items.
     */
    withSearch?: boolean | 'auto';
}
/** The `@internal` props: on the element, never in `JSX.WppSelect` — for this library's own components to pass. */
interface WppSelectInternalProps {
    /**
     * This is property for internal use only. It is used to render text variant of the WppSelect component (used in WppPagination component)
     */
    isTextSelect?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppSelect`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSelectProps extends WppSelectOwnProps, WppSelectInternalProps, Omit<WppBaseProps<HTMLWppSelectElement>, keyof WppSelectOwnProps | keyof WppSelectInternalProps> {
}
/** The own props as the element exposes them (`Components.WppSelect`). */
interface WppSelectElementProps {
    /**
     * Contains the component `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the input should be focused on page load.
     */
    autoFocus: boolean;
    /**
     * If `true`, the search input should retain its value when the dropdown is closed. This is useful for cases where the user might want to continue searching
     */
    consistentSearch: boolean;
    /**
     * If the input is disabled.
     */
    disabled: boolean;
    /**
     * Defines the displayed input value. If provided overrides the existing displayed value. This property should be used only in custom single selects.
     */
    displayValue: string;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Defines the dropdown width. The width of the dropdown cannot be smaller than the width of the trigger element.
     */
    dropdownWidth: 'auto' | string;
    /**
     * If true, wouldn't update `select` when the list changes.
     */
    enableStaticOptions: boolean;
    /**
     * Helper function to return the key of the list-item in the list. Should be used when the value of the list item is an object.
     */
    getItemKey: (value: ListValue) => string | number | undefined;
    /**
     * Defines the type of input NOTE: Used only in `WppCombinedSelect`
     */
    inputType: InputTypes;
    /**
     * Defines the combined input value.
     */
    inputValue: string;
    /**
     * Defines if the dropdown of the select is opened or not. This property is used to control the direction of chevron icon (opened / closed). This property should be used only in custom single selects.
     */
    isDropdownOpen: boolean;
    /**
     * This is property for internal use only. It is used to render text variant of the WppSelect component (used in WppPagination component)
     */
    isTextSelect: boolean;
    /**
     * Indicates the configuration of the label.
     */
    labelConfig?: SelectLabelConfig;
    /**
     * Tooltip config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * List of items in the dropdown. The items should have at least a `label` and a `value`.
     */
    list: ListItemInterface[];
    /**
     * If the component is loading.
     */
    loading: boolean;
    /**
     * Defines the component locale types.
     */
    locales: Partial<SelectLocaleInterface>;
    /**
     * Defines the custom mask options. Currently, it can be used with the following types: 'decimal', 'text', 'tel' NOTE: Used only in `WppCombinedSelect`.
     */
    maskOptions?: MaskOptions;
    /**
     * Defines multiple select, maximum selected items to show.
     */
    maxItemsToDisplay: number;
    /**
     * Defines the input message maximum length. The message will get truncated after limit is reached. This property has to be used together with "message".
     */
    maxHelperTextLength?: number;
    /**
     * Defines the maximum number of items the user can select in a dropdown. If the maximum number is reached, the other items are disabled. This property can be used only on the "multiple" select.
     */
    maximumSelectedItems?: number;
    /**
     * Defines the input message. The message is placed right below the select or in a tooltip when `helperTextInTooltip` is enabled.
     */
    helperText?: string;
    /**
     * Render error/warning/info message in tooltip instead of an inline message below a select element. Only renders a tooltip when `helperText` is provided with an error or warning `helperTextType`; otherwise it has no effect.
     */
    helperTextInTooltip: boolean;
    /**
     * Defines the input message type, which can be "error" or "warning". This controls the visual validation state even when no message is provided.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the input name.
     */
    name?: string;
    /**
     * Defines the input placeholder.
     */
    placeholder?: string;
    /**
     * If the input is required.
     */
    required: boolean;
    /**
     * If `true`, scrolls the selected item into view when the dropdown opens in WppSelect type='single'.
     */
    scrollSelectedItemIntoView: boolean;
    /**
     * If `true`, renders a "Select all (N)" checkbox and divider at the top of multiple select dropdowns, and selected items are pinned to the top of the dropdown when it is opened. Set to `false` to hide the "Select all (N)" option and its divider when the feature is not needed.
     */
    showSelectAllOption: boolean;
    /**
     * If 'true', instead of displaying comma-separated values, the input should show the text "All selected" when all options in the multi-select are selected.
     */
    showSelectAllText: boolean;
    /**
     * Defines the input size.
     */
    size: SelectSize;
    /**
     * Defines the dropdown configuration of the tooltip of the select's message. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Used to control whether or not the selected value from a text-select should be truncated with an ellipsis (three dots) to fit within a specified width. If set to false, the selected value from the text-select may appear on multiple lines. If set to true (which is the default), the content will always be on 1 line and will be truncated.
     */
    truncate: boolean;
    /**
     * Defines the WppSelect component type. Valid values: 'single' | 'multiple' | 'combined'
     */
    type: SelectTypes;
    /**
     * Defines the input value.
     */
    value: SelectValue | SelectValue[];
    /**
     * If `true`, the multiple select dropdown has a controls footer. When `showSelectAllOption` is enabled, the footer shows Clear and Apply actions. When `showSelectAllOption` is disabled, the footer keeps the legacy Select All and Clear actions.
     */
    withFolder: boolean;
    /**
     * If `true` the search field will appear. The default value 'auto' displays the search only when the number of items displayed is >= 10.
     */
    withSearch: boolean | 'auto';
}
/** The component's ref methods. */
interface WppSelectMethods {
    /**
     * Sets focus on the select and opens the dropdown.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppSelect` receives: its `detail`, dispatched on the element. */
export interface WppSelectCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppSelectElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSelect`, this library's `JSX.WppSelect` (`docs/api/README.md` §1). */
        interface WppSelect extends WppSelectOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSelect`); `HTMLWppSelectElement` extends it. */
        interface WppSelect extends Readonly<WppSelectElementProps>, WppSelectMethods {
        }
    }
}
declare global {
    /** What a `WppSelect` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSelectElement extends WppElement<Components.WppSelect> {
    }
}
export {};
