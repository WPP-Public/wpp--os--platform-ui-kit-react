/**
 * The public types of `wpp-input-search` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LoadMoreHandler } from '../WppSelectAutocomplete/types.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { SelectOptionChangeEventDetail } from '../WppSelect/types.js';
export type InputSearchOption = Record<string, any>;
export type InputSearchOptionList = InputSearchOption[];
export interface InputSearchDefaultOption extends InputSearchOption {
    id: InputSearchOptionId;
    label: string;
}
export type InputSearchChangeEventDetail = ({
    value: InputSearchOptionList;
    reason: InputSearchChangeReason;
} & {
    name?: string;
}) | ((SelectOptionChangeEventDetail & {
    reason: 'selectOption';
}) & {
    name?: string;
}) | ({
    value: null;
    reason: 'removeOption';
} & {
    name?: string;
});
export type InputSearchChangeReason = 'applyOption' | 'removeOption' | 'selectOption';
export type InputSearchOptionId = string | number;
export type InputSearchGetOptionIdHandler = (item: InputSearchOption) => InputSearchOptionId;
export type InputSearchGetOptionLabelHandler = (item: InputSearchOption) => string;
export interface InputSearchLocales {
    nothingFound?: string;
    loading?: string;
    dropdownHeader?: string;
    /**
     * Accessible name for the clear (cross) button shown when the search has a value.
     * Defaults to 'Clear search'.
     */
    clearButtonLabel?: string;
    /**
     * Accessible name for the options `listbox` popup. Defaults to 'Search results'.
     */
    optionsListLabel?: string;
    /**
     * Accessible name for the search input, used when no visible label or placeholder
     * is provided. Defaults to 'Search'.
     */
    searchLabel?: string;
}
export type InputSearchLabelConfig = LabelConfig;
/** The props of `wpp-input-search`, all optional — published as `JSX.WppInputSearch`. */
interface WppInputSearchOwnProps {
    /**
     * If `true`, the component should be focused on page load
     */
    autoFocus?: boolean;
    /**
     * If the component is disabled.
     */
    disabled?: boolean;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig?: DropdownConfig;
    /**
     * Defines the dropdown width.
     */
    dropdownWidth?: 'auto' | string;
    /**
     * Helper that gets ID values from the search options.
     */
    getOptionId?: InputSearchGetOptionIdHandler;
    /**
     * Helper that gets a label from the search options.
     */
    getOptionLabel?: InputSearchGetOptionLabelHandler;
    /**
     * If `true`, the search will highlight options
     */
    highlight?: boolean;
    /**
     * If the autocomplete options list has infinite scroll. This overrides the `simpleSearch` prop and considers it as `false`. This prop shouldn't change after the component is rendered.
     */
    infinite?: boolean;
    /**
     * If infinite scroll can request more pages to load.
     */
    infiniteLastPage?: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: InputSearchLabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Helper that requests to load more options on infinite scroll. This request is considered done when the returned `Promise` is settled. This prop is required when `infinite` is set to `true`.
     */
    loadMore?: LoadMoreHandler;
    /**
     * If the component is loading.
     */
    loading?: boolean;
    /**
     * Indicates locales for search component
     */
    locales?: Partial<InputSearchLocales>;
    /**
     * Defines the input message maximum length.
     */
    maxHelperTextLength?: number;
    /**
     * Defines the input message.
     */
    helperText?: string;
    /**
     * Defines the input message type.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the search name.
     */
    name?: string;
    /**
     * Emitted when the search loses focus
     */
    onWppBlur?: (event: WppInputSearchCustomEvent<void>) => void;
    /**
     * Emitted when the search value changes
     */
    onWppChange?: (event: WppInputSearchCustomEvent<InputSearchChangeEventDetail>) => void;
    /**
     * Emitted when the search receives focus
     */
    onWppFocus?: (event: WppInputSearchCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when the search value changes
     */
    onWppSearchValueChange?: (event: WppInputSearchCustomEvent<string>) => void;
    /**
     * If `true`, the dropdown will be opened on click
     */
    openDropdownOnClick?: boolean;
    /**
     * Defines the input placeholder.
     */
    placeholder?: string;
    /**
     * If `true`, the input is required
     */
    required?: boolean;
    /**
     * If `true`, search will show the dropdown with options
     */
    showOptions?: boolean;
    /**
     * If `true`, search automatically filters options on search instead of relying on updates of the slotted options list. This prop shouldn't change after the component is rendered.
     */
    simpleSearch?: boolean;
    /**
     * Defines the input size.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * Defines the selected items.
     */
    value?: InputSearchOption[];
}
/**
 * The component's props: its own props (`JSX.WppInputSearch`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputSearchProps extends WppInputSearchOwnProps, Omit<WppBaseProps<HTMLWppInputSearchElement>, keyof WppInputSearchOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputSearch`). */
interface WppInputSearchElementProps {
    /**
     * If `true`, the component should be focused on page load
     */
    autoFocus: boolean;
    /**
     * If the component is disabled.
     */
    disabled: boolean;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Defines the dropdown width.
     */
    dropdownWidth: 'auto' | string;
    /**
     * Helper that gets ID values from the search options.
     */
    getOptionId: InputSearchGetOptionIdHandler;
    /**
     * Helper that gets a label from the search options.
     */
    getOptionLabel: InputSearchGetOptionLabelHandler;
    /**
     * If `true`, the search will highlight options
     */
    highlight: boolean;
    /**
     * If the autocomplete options list has infinite scroll. This overrides the `simpleSearch` prop and considers it as `false`. This prop shouldn't change after the component is rendered.
     */
    infinite: boolean;
    /**
     * If infinite scroll can request more pages to load.
     */
    infiniteLastPage: boolean;
    /**
     * Indicates label config
     */
    labelConfig?: InputSearchLabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Helper that requests to load more options on infinite scroll. This request is considered done when the returned `Promise` is settled. This prop is required when `infinite` is set to `true`.
     */
    loadMore?: LoadMoreHandler;
    /**
     * If the component is loading.
     */
    loading: boolean;
    /**
     * Indicates locales for search component
     */
    locales: Partial<InputSearchLocales>;
    /**
     * Defines the input message maximum length.
     */
    maxHelperTextLength?: number;
    /**
     * Defines the input message.
     */
    helperText?: string;
    /**
     * Defines the input message type.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Defines the search name.
     */
    name?: string;
    /**
     * If `true`, the dropdown will be opened on click
     */
    openDropdownOnClick: boolean;
    /**
     * Defines the input placeholder.
     */
    placeholder?: string;
    /**
     * If `true`, the input is required
     */
    required: boolean;
    /**
     * If `true`, search will show the dropdown with options
     */
    showOptions: boolean;
    /**
     * If `true`, search automatically filters options on search instead of relying on updates of the slotted options list. This prop shouldn't change after the component is rendered.
     */
    simpleSearch: boolean;
    /**
     * Defines the input size.
     */
    size: 'md' | 'sm';
    /**
     * Defines the selected items.
     */
    value: InputSearchOption[];
}
/** The component's ref methods. */
interface WppInputSearchMethods {
    /**
     * Sets focus on native input
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppInputSearch` receives: its `detail`, dispatched on the element. */
export interface WppInputSearchCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInputSearchElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputSearch` (`JSX.WppInputSearch`, `docs/api/README.md` §1). */
        interface WppInputSearch extends WppInputSearchOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputSearch`); `HTMLWppInputSearchElement` extends it. */
        interface WppInputSearch extends Readonly<WppInputSearchElementProps>, WppInputSearchMethods {
        }
    }
}
declare global {
    /** What a `WppInputSearch` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputSearchElement extends WppElement<Components.WppInputSearch> {
    }
}
export {};
