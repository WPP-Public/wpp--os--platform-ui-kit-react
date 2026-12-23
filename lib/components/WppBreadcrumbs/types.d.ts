/**
 * The public types of `wpp-breadcrumbs` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface BreadcrumbsItemState {
    label: string;
    path: string;
}
export interface BreadcrumbsItemEventDetails {
    path: string;
    label: string;
}
export type WppBreadcrumbsAriaProps = {
    navigation?: Pick<AriaProps, 'label' | 'labelledby'>;
};
export interface BreadcrumbsLocaleInterface {
    navigationLabel: string;
    showMoreLabel: string;
}
/** The props of `wpp-breadcrumbs`, all optional — published as `JSX.WppBreadcrumbs`. */
interface WppBreadcrumbsOwnProps {
    /**
     * The trail's navigation landmark: `navigation.label` names it, over `locales.navigationLabel`; `navigation.labelledby` names it by another element's id, and then no label is set unless `navigation.label` is given. Not used with `backBtnLabel`, which has no landmark.
     */
    ariaProps?: WppBreadcrumbsAriaProps;
    /**
     * Replaces the trail with one back button: a 20 px left chevron and this label. A click, Enter or Space emits `onWppChange` with `{ path: 'back', label }`.
     */
    backBtnLabel?: string;
    /**
     * The tippy.js options of the menu that holds the collapsed items (see `items`), over its defaults: it opens below the "more" icon's start, as wide as its items. All options: https://atomiks.github.io/tippyjs/v6/all-props/
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The pages, from the first to the current one, each `{ label, path }`. The last is the current page: `--wpp-color-foreground-primary` text, never a Tab stop. With more than five, the first stays, the last three show, and those between go into a menu behind a "more" icon.
     */
    items?: BreadcrumbsItemState[];
    /**
     * The landmark's name (`navigationLabel`, default "Breadcrumb") and the collapsed-items menu's (`showMoreLabel`, default "Show more breadcrumb items"), for translation.
     */
    locales?: Partial<BreadcrumbsLocaleInterface>;
    /**
     * The longest label shown whole, in characters. A longer one is cut to this length, ending in an ellipsis (or with one in its middle: `middleTruncation`), and shown whole in a tooltip on hover and keyboard focus. Screen readers always read the whole label.
     */
    maxLabelLength?: number;
    /**
     * Cuts a long label in its middle, keeping its start and end (`Campaign…overview`), instead of at its end (see `maxLabelLength`).
     */
    middleTruncation?: boolean;
    /**
     * Makes each item a native `a` with `href={path}`, which the browser follows (an app rendered on the server); the current page is a link too, out of the Tab order. Off, items emit `onWppChange` and the app routes: a click, Enter or Space.
     */
    nativeLink?: boolean;
    /**
     * Fires when a page is chosen, by click, Enter or Space, in the trail or in the collapsed-items menu: `detail` is `{ path, label }`, or `{ path: 'back', label: backBtnLabel }` from the back button. Not with `nativeLink`, where the browser navigates.
     */
    onWppChange?: (event: WppBreadcrumbsCustomEvent<BreadcrumbsItemEventDetails>) => void;
}
/**
 * The component's props: its own props (`JSX.WppBreadcrumbs`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppBreadcrumbsProps extends WppBreadcrumbsOwnProps, Omit<WppBaseProps<HTMLWppBreadcrumbsElement>, keyof WppBreadcrumbsOwnProps> {
}
/** The own props as the element exposes them (`Components.WppBreadcrumbs`). */
interface WppBreadcrumbsElementProps {
    /**
     * Grouped ARIA props for the breadcrumb navigation landmark: { label?, labelledby? } Precedence: ariaProps > locales > defaults
     */
    ariaProps?: WppBreadcrumbsAriaProps;
    /**
     * If provided, renders a back button with the specified label instead of the breadcrumb. If undefined, renders the default breadcrumb.
     */
    backBtnLabel?: string;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Defines an array of breadcrumb items.
     */
    items: BreadcrumbsItemState[];
    /**
     * Locales for accessible strings (navigation landmark label and the collapsed-items menu label).
     */
    locales?: Partial<BreadcrumbsLocaleInterface>;
    /**
     * Defines the maximum label length (in characters) of a single item.
     */
    maxLabelLength: number;
    /**
     * If the alternative truncation mode is enabled (items are truncated evenly with an ellipsis in the middle of the title).
     */
    middleTruncation: boolean;
    /**
     * If the navigation link behaves as an `a` tag. If the app uses `client side render`, leave as `false`, and if the app uses `server side render`, change to `true`. This prop is not dynamic, so, when changing its value in Storybook, refresh the page to see the change reflected.
     */
    nativeLink: boolean;
}
/** The event an `onWpp*` prop of `WppBreadcrumbs` receives: its `detail`, dispatched on the element. */
export interface WppBreadcrumbsCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppBreadcrumbsElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppBreadcrumbs`, this library's `JSX.WppBreadcrumbs` (`docs/api/README.md` §1). */
        interface WppBreadcrumbs extends WppBreadcrumbsOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppBreadcrumbs`); `HTMLWppBreadcrumbsElement` extends it. */
        interface WppBreadcrumbs extends Readonly<WppBreadcrumbsElementProps> {
        }
    }
}
declare global {
    /** What a `WppBreadcrumbs` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppBreadcrumbsElement extends WppElement<Components.WppBreadcrumbs> {
    }
}
export {};
