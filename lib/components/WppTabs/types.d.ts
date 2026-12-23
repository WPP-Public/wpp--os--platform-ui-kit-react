/**
 * The public types of `wpp-tabs` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface TabsChangeEventDetail {
    itemId: string;
    value: string;
}
export interface TabChangeEventDetail {
    value: string;
}
export type WppTabsAriaProps = {
    tablist?: Pick<AriaProps, 'label' | 'labelledby'>;
};
export type WppTabAriaProps = {
    tab?: Pick<AriaProps, 'label' | 'describedby' | 'controls'>;
};
export interface TabsLocaleInterface {
    tablistLabel: string;
}
/** The props of `wpp-tabs`, all optional — published as `JSX.WppTabs`. */
interface WppTabsOwnProps {
    /**
     * Names the tab list for screen readers: `tablist.label` becomes its `aria-label`, or
     * `tablist.labelledby` points at the id of a visible heading (`aria-labelledby`, and then no
     * `aria-label`). Either wins over `locales.tablistLabel`.
     */
    ariaProps?: WppTabsAriaProps;
    /**
     * Translations of the list's built-in accessible text: `tablistLabel` is its name ("Tabs" by
     * default) when `ariaProps.tablist` gives none.
     */
    locales?: Partial<TabsLocaleInterface>;
    /**
     * Fires when another tab is selected - clicked, or Enter or Space pressed on it - and when
     * `value` changes; never on the first render. `detail.value` is the selected tab's `value`;
     * `detail.itemId` is always empty.
     */
    onWppChange?: (event: WppTabsCustomEvent<TabsChangeEventDetail>) => void;
    /**
     * The size of every tab in the list, over each tab's own `size`: `md`, 40 px tall; `sm`, 36 px.
     * The track under the tabs is 1 px and the bar under the selected tab 2 px in both.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * The `value` of the selected tab: it is highlighted, the bar slides under it, and it is the
     * list's one stop in the Tab order. The list changes it itself when another tab is selected.
     */
    value: string;
}
/**
 * The component's props: its own props (`JSX.WppTabs`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTabsProps extends WppTabsOwnProps, Omit<WppBaseProps<HTMLWppTabsElement>, keyof WppTabsOwnProps> {
}
/** The own props as the element exposes them (`Components.WppTabs`). */
interface WppTabsElementProps {
    /**
     * Grouped ARIA props for the tablist: { label?, labelledby? } Precedence: ariaProps > locales > defaults
     */
    ariaProps?: WppTabsAriaProps;
    /**
     * Locales for accessible strings. Only tablistLabel currently.
     */
    locales?: Partial<TabsLocaleInterface>;
    /**
     * Indicates tabs size
     */
    size: 'md' | 'sm';
    /**
     * Defines the active tab `itemId`.
     */
    value: string;
}
/** The event an `onWpp*` prop of `WppTabs` receives: its `detail`, dispatched on the element. */
export interface WppTabsCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppTabsElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTabs` (`JSX.WppTabs`, `docs/api/README.md` §1). */
        interface WppTabs extends WppTabsOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTabs`); `HTMLWppTabsElement` extends it. */
        interface WppTabs extends Readonly<WppTabsElementProps> {
        }
    }
}
declare global {
    /** What a `WppTabs` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTabsElement extends WppElement<Components.WppTabs> {
    }
}
export {};
