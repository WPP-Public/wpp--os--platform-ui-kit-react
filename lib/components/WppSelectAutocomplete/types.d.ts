/**
 * The public types of `wpp-select-autocomplete` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { ListValue } from '../WppListItem/types.js';
import type { ListItemInterface, SelectOptionChangeEventDetail } from '../WppSelect/types.js';
export type SelectAutocompleteOption = Record<string, any>;
export type SelectAutocompleteTypes = 'regular' | 'extended';
export type SelectAutocompleteChangeReason = 'removeOption' | 'selectOption';
export type SelectAutocompleteChangeEventDetail = ({
    value: ListValue[];
    selectedOptions: ListItemInterface[];
    reason: SelectAutocompleteChangeReason;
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
export type GetItemKeyType<V = any, K = string | number> = (value: V) => K | undefined;
export interface SelectAutocompleteLocales {
    nothingFound: string;
    loading: string;
    selected: (count: number) => string;
    showMore: string;
    showLess: string;
    suggestionTitle: string;
    createNewElement: (query: string) => string;
    clearMultiple: string;
    clearSingle: string;
    /**
     * Accessible name for the autocomplete input, used when no visible label or placeholder
     * is provided. Defaults to 'Search'.
     */
    searchLabel?: string;
    /**
     * Accessible name for the options listbox. Defaults to 'Search results'.
     */
    optionsListLabel?: string;
}
export interface CancellablePromise<T> extends Promise<T> {
    cancelled?: boolean;
}
export type LoadMoreHandler = () => Promise<void>;
/** The props of `wpp-select-autocomplete`, all optional — published as `JSX.WppSelectAutocomplete`. */
interface WppSelectAutocompleteOwnProps {
    /**
     * `label` names the options list for screen readers (default "Search results"); the field is named
     * by the label, else the placeholder, else `locales.searchLabel`.
     */
    ariaProps?: AriaProps;
    /**
     * Focuses the field when it first renders, with the keyboard ring.
     */
    autoFocus?: boolean;
    /**
     * Fades the whole component - label, field, message and pills - to 40% in its enabled colours, and takes the
     * field, its clear icon and its pills out of use.
     */
    disabled?: boolean;
    /**
     * With `showCreateNewElement`: `true` shows the create button only when the query finds nothing;
     * `false` under every query's results too.
     */
    displayBtnWhenListEmpty?: boolean;
    /**
     * Options for the dropdown, a tippy.js popup (https://atomiks.github.io/tippyjs/v6/all-props/),
     * over the defaults: below the field, 4 px from it, opened by the field.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The dropdown's width: `auto`, the field's; a CSS length otherwise.
     */
    dropdownWidth?: 'auto' | string;
    /**
     * For options whose `value` is an object: the key that tells two values apart, for the selection
     * and the options' keys. Without it, values are compared in full.
     */
    getItemKey?: GetItemKeyType;
    /**
     * The list loads in pages: scrolling near its end calls `loadMore` until `infiniteLastPage`, a
     * spinner under the options meanwhile. Set it once.
     */
    infinite?: boolean;
    /**
     * With `infinite`: `true` when there is no page left to load.
     */
    infiniteLastPage?: boolean;
    /**
     * The label above the field (`text`, and its `icon`, `description` and tooltip); without `text`,
     * none.
     */
    labelConfig?: LabelConfig;
    /**
     * Options for the label's tooltip, a tippy.js popup.
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * With `multiple`: at most this many values (above 0); once reached, the field closes and other
     * options cannot be chosen. A longer `value` is cut to it, with `wppChange`.
     */
    limitSelectedItems?: number;
    /**
     * The options: each a `label` and the `value` choosing it gives `value`, with any `WppListItem`
     * prop (`disabled`, `slots` ...). Without `simpleSearch`, the app filters it by the query
     * (`onWppSearchValueChange`).
     */
    list?: ListItemInterface[];
    /**
     * With `infinite`: called for the next page; the page is loaded when its promise settles.
     */
    loadMore?: LoadMoreHandler;
    /**
     * Shows "Loading..." with a spinner in place of the options, and stops a page still loading.
     */
    loading?: boolean;
    /**
     * The texts, over the English defaults: `nothingFound`, `loading`, `selected(count)`, `showMore`,
     * `showLess`, `suggestionTitle`, `createNewElement(query)`, `clearMultiple`, `searchLabel`,
     * `optionsListLabel`.
     */
    locales?: Partial<SelectAutocompleteLocales>;
    /**
     * The message's length beyond which it is cut, its whole text in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * A message 4 px under the field, its colour by `helperTextType`.
     */
    helperText?: string;
    /**
     * `warning` or `error`: the message's colour and icon, and the field's border
     * (`--wpp-color-border-warning` or `--wpp-color-border-negative`); an error also marks the field invalid.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Several values: each choice adds or removes one, the dropdown stays open, and the field shows
     * their labels at rest (`type`) with a clear icon.
     */
    multiple?: boolean;
    /**
     * The input's name, and `wppChange`'s `name`. Not its id, which is unique on the page.
     */
    name?: string;
    /**
     * Fires when focus leaves the field and its dropdown.
     */
    onWppBlur?: (event: WppSelectAutocompleteCustomEvent<void>) => void;
    /**
     * Fires when values are chosen, removed or cleared, with the new `value`, its options and the
     * reason; not when the app sets `value`, unless cut to `limitSelectedItems`.
     */
    onWppChange?: (event: WppSelectAutocompleteCustomEvent<SelectAutocompleteChangeEventDetail>) => void;
    /**
     * Fires with the query when the create button is clicked.
     */
    onWppCreateNewOption?: (event: WppSelectAutocompleteCustomEvent<string>) => void;
    /**
     * Fires, with the browser's focus event, when the field's input takes focus.
     */
    onWppFocus?: (event: WppSelectAutocompleteCustomEvent<FocusEvent>) => void;
    /**
     * Fires with the query, trimmed, at each change; also when it is cleared.
     */
    onWppSearchValueChange?: (event: WppSelectAutocompleteCustomEvent<string>) => void;
    /**
     * Keeps the query when the field loses focus or a value is chosen, hidden while the value shows.
     */
    persistentSearch?: boolean;
    /**
     * Not used by the pills, which show a cut label's tooltip themselves.
     */
    pillTooltipConfig?: DropdownConfig;
    /**
     * The field's hint while it is empty and not in use; also its name for screen readers without a
     * label.
     */
    placeholder?: string;
    /**
     * Marks the field required, the label without "(optional)".
     */
    required?: boolean;
    /**
     * Adds a "Create "query"" action button under the results, below a divider
     * (`displayBtnWhenListEmpty` says when), which fires `onWppCreateNewOption`.
     */
    showCreateNewElement?: boolean;
    /**
     * The field filters `list` itself: the options whose label holds the query, highlighted. Set it
     * once.
     */
    simpleSearch?: boolean;
    /**
     * `md`: a 40 px field with 8 px corners. `sm`: 32 px with 6 px corners.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * Options shown under "Suggestions" while there is no query.
     */
    suggestions?: ListItemInterface[];
    /**
     * With `multiple`: `regular` shows the chosen labels in the field ("A, B, +3") and the values as
     * pills at the top of the dropdown; `extended` shows "n selected" and the pills under the field.
     */
    type?: SelectAutocompleteTypes;
    /**
     * The chosen values (the options' `value`s); the component's own as values are chosen, following
     * the prop.
     */
    value?: ListValue[];
}
/**
 * The component's props: its own props (`JSX.WppSelectAutocomplete`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSelectAutocompleteProps extends WppSelectAutocompleteOwnProps, Omit<WppBaseProps<HTMLWppSelectAutocompleteElement>, keyof WppSelectAutocompleteOwnProps> {
}
/** The own props as the element exposes them (`Components.WppSelectAutocomplete`). */
interface WppSelectAutocompleteElementProps {
    /**
     * Contains the autocomplete `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, the component should be focused on page load
     */
    autoFocus: boolean;
    /**
     * If the component is disabled.
     */
    disabled: boolean;
    /**
     * Controls when the "Create new element" button is displayed. By default, it is true, meaning that it will be displayed only when the list is empty. If set to "false", then the button will always be displayed.
     */
    displayBtnWhenListEmpty: boolean;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Defines the dropdown width.
     */
    dropdownWidth: 'auto' | string;
    /**
     * Helper function to return the key of the list-item in the list. Should be used when the value of the list item is an object.
     */
    getItemKey: GetItemKeyType;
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
    labelConfig?: LabelConfig;
    /**
     * Tooltip config for label, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Maximum number of options that can be selected. Allowed only in case when 'multiple' prop is set to 'true'. Zero or fewer means there is no limit on number of selected items.
     */
    limitSelectedItems: number;
    /**
     * List of items in the dropdown.
     */
    list: ListItemInterface[];
    /**
     * Helper that requests to load more options on infinite scroll. This request is considered done when the returned `Promise` is settled. This prop is required when `infinite` is set to `true`.
     */
    loadMore?: LoadMoreHandler;
    /**
     * If the component is loading.
     */
    loading: boolean;
    /**
     * Indicates locales for autocomplete component
     */
    locales: Partial<SelectAutocompleteLocales>;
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
     * If `true`, the autocomplete will give the possibility to select multiple options
     */
    multiple: boolean;
    /**
     * Defines the autocomplete name.
     */
    name?: string;
    /**
     * If `true`, the search will be persistent and will not be cleared on losing the focus.
     */
    persistentSearch: boolean;
    /**
     * Tooltip config for WppPill's, under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    pillTooltipConfig: DropdownConfig;
    /**
     * Defines the input placeholder.
     */
    placeholder?: string;
    /**
     * If `true`, the input is required
     */
    required: boolean;
    /**
     * If `true`, the autocomplete will show the "Create new element" button. 'displayBtnWhenListEmpty' prop controls when it will be displayed.
     */
    showCreateNewElement: boolean;
    /**
     * If `true`, autocomplete automatically filters options on search instead of relying on updates of the slotted options list. This prop shouldn't change after the component is rendered.
     */
    simpleSearch: boolean;
    /**
     * Defines the input size.
     */
    size: 'md' | 'sm';
    /**
     * Suggestion list of items in the dropdown.
     */
    suggestions?: ListItemInterface[];
    /**
     * Defines the autocomplete type.
     */
    type: SelectAutocompleteTypes;
    /**
     * Defines the selected items.
     */
    value: ListValue[];
}
/** The component's ref methods. */
interface WppSelectAutocompleteMethods {
    /**
     * Sets focus on native input
     */
    setFocus(isOutlined?: boolean): Promise<void>;
}
/** The event an `onWpp*` prop of `WppSelectAutocomplete` receives: its `detail`, dispatched on the element. */
export interface WppSelectAutocompleteCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppSelectAutocompleteElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSelectAutocomplete` (`docs/api/README.md` §1). */
        interface WppSelectAutocomplete extends WppSelectAutocompleteOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSelectAutocomplete`); `HTMLWppSelectAutocompleteElement` extends it. */
        interface WppSelectAutocomplete extends Readonly<WppSelectAutocompleteElementProps>, WppSelectAutocompleteMethods {
        }
    }
}
declare global {
    /** What a `WppSelectAutocomplete` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSelectAutocompleteElement extends WppElement<Components.WppSelectAutocomplete> {
    }
}
export {};
