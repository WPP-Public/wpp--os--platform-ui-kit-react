/**
 * The public types of `wpp-top-nav-sticky` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface TopNavStickyButtonItem {
    variant: 'primary' | 'secondary' | 'action-button';
    text: string;
    disabled?: boolean;
    loading?: boolean;
    iconStart?: `wpp-icon-${string}`;
    iconEnd?: `wpp-icon-${string}`;
}
export interface TopNavStickyTabItem {
    text: string;
    value: string;
    counter?: number;
    icon?: `wpp-icon-${string}`;
}
export type TopNavStickyVariants = 'small' | 'medium' | 'with-tabs';
export type VisibilityClasses = `visible` | `invisible` | '';
export interface TopNavStickyLocales {
    /** Accessible name of the back button on the left of the title. */
    backButtonLabel: string;
}
/** The props of `wpp-top-nav-sticky`, all optional — published as `JSX.WppTopNavSticky`. */
interface WppTopNavStickyOwnProps {
    /**
     * The title, in M-Strong text, after the back button.
     */
    barTitle?: string;
    /**
     * The buttons at the right end, `small` variant only, 12 px apart: the `action-button` first (a
     * primary action button), then the `secondary` ones (S buttons, the first listed nearest the
     * primary) and the `primary` one last, whatever their order here. At most one action button, two
     * secondary and one primary: one more logs an error and shows no buttons. A click emits `onWppClickBtn`, unless the item is
     * `disabled` or `loading`.
     */
    buttons?: TopNavStickyButtonItem[];
    /**
     * The texts it gives screen readers, for translation, each key optional: `back` names the back
     * button, which shows only a chevron (default `'Back'`).
     */
    locales?: Partial<TopNavStickyLocales>;
    /**
     * How far below the top of the window, in px, the bar shows. Leave it out to show it right below
     * the app's header (`div.wpp > header`), measured once mounted; with no such header, 63 px.
     */
    offsetFromTop?: number;
    /**
     * Emitted when the back button (the chevron before the title) is clicked. Its `detail` is `null`.
     */
    onWppClickBackIcon?: (event: WppTopNavStickyCustomEvent<void>) => void;
    /**
     * Emitted when a button from `buttons` is clicked, never while it is `disabled` or `loading`. Its
     * `detail` is that item, as given.
     */
    onWppClickBtn?: (event: WppTopNavStickyCustomEvent<TopNavStickyButtonItem>) => void;
    /**
     * Emitted when a tab is clicked, which selects it. Its `detail` is that tab's item from `tabs`.
     */
    onWppClickTab?: (event: WppTopNavStickyCustomEvent<TopNavStickyTabItem>) => void;
    /**
     * How far the window must scroll, in px, before the bar slides in; above it, the bar slides out.
     * Checked on each window scroll, so the bar stays hidden until the first one.
     */
    scrollTreshold?: number;
    /**
     * `with-tabs` only: the size of every tab - `sm`, 36 px tall; `md`, 40 px.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    tabSize?: 'md' | 'sm';
    /**
     * `with-tabs` only: the tabs under the title, one per item (its `text`, `value`, `counter` and
     * `icon`). The first is selected, and stays selected while it is in the list; a click selects
     * another and emits `onWppClickTab`.
     */
    tabs?: TopNavStickyTabItem[];
    /**
     * `small`: one 56 px row - back button, title and `buttons`. `medium`: a 24 px title row over the
     * 32 px `content` slot, 88 px in all. `with-tabs`: the title row over the `tabs`, with no padding
     * under them.
     */
    variant?: TopNavStickyVariants;
    /**
     * Shows the back button, a left chevron before the title; a click emits `onWppClickBackIcon`.
     */
    withBackButton?: boolean;
    /**
     * The bar's `z-index`, by default above the page's top bar and below the OS bar.
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppTopNavSticky`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTopNavStickyProps extends WppTopNavStickyOwnProps, Omit<WppBaseProps<HTMLWppTopNavStickyElement>, keyof WppTopNavStickyOwnProps> {
}
/** The own props as the element exposes them (`Components.WppTopNavSticky`). */
interface WppTopNavStickyElementProps {
    /**
     * The title on the sticky bar.
     */
    barTitle: string;
    /**
     * The configuration of the buttons. Based on this array with config items, buttons are placed on the sticky bar. There can be at most 1 primary button, at most 2 secondary buttons and at most 1 action button.
     */
    buttons: TopNavStickyButtonItem[];
    /**
     * The texts it gives screen readers.
     */
    locales: Partial<TopNavStickyLocales>;
    /**
     * The offset from the top edge of the screen. In most cases, this shouldn't be used, as the sticky-bar searches for the os-bar and places itself right below it. Use this just when the sticky-bar does not find the os-bar.
     */
    offsetFromTop?: number;
    /**
     * The distance in pixels after which the sticky bar will become visible. The default value is 200px.
     */
    scrollTreshold: number;
    /**
     * The size of the tab items. This prop can only be used for the "with-tabs" variant.
     */
    tabSize: 'md' | 'sm';
    /**
     * The configuration of the tabs. Based on this array with config items, tabs are placed on the sticky bar. This prop can only be used for the "with-tabs" variant.
     */
    tabs: TopNavStickyTabItem[];
    /**
     * The variant of the sticky-bar.
     */
    variant: TopNavStickyVariants;
    /**
     * If the sticky bar has the back button (on the left of the title). By default, the back button is shown.
     */
    withBackButton: boolean;
    /**
     * The zIndex of the sticky bar.
     */
    zIndex: number;
}
/** The event an `onWpp*` prop of `WppTopNavSticky` receives: its `detail`, dispatched on the element. */
export interface WppTopNavStickyCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppTopNavStickyElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTopNavSticky`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppTopNavSticky extends WppTopNavStickyOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTopNavSticky`); `HTMLWppTopNavStickyElement` extends it. */
        interface WppTopNavSticky extends Readonly<WppTopNavStickyElementProps> {
        }
    }
}
declare global {
    /** What a `WppTopNavSticky` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTopNavStickyElement extends WppElement<Components.WppTopNavSticky> {
    }
}
export {};
