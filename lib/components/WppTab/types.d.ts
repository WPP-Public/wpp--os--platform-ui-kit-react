/**
 * The public types of `wpp-tab` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { TabChangeEventDetail, WppTabAriaProps } from '../WppTabs/types.js';
/** The props of `wpp-tab`, all optional — published as `JSX.WppTab`. */
interface WppTabOwnProps {
    /**
     * Marks the tab as the selected one: its label and icon turn `--wpp-color-foreground-brand`,
     * `aria-selected` is `true`, and it is the tab Tab reaches (`tabindex=0`; an unselected tab is
     * `-1`). The bar under it is the tab list's, which slides to the selected tab.
     */
    active?: boolean;
    /**
     * ARIA attributes for the tab, under `tab`: `label`, `describedby` and `controls` (the id of the
     * panel the tab shows) become `aria-label`, `aria-describedby` and `aria-controls` on the root.
     */
    ariaProps?: WppTabAriaProps;
    /**
     * A number shown in brackets after the label, `(3)`, 4 px from it and in the regular weight.
     * Hidden while it is 0 (the default) or less.
     */
    counter?: number;
    /**
     * Fades the label and icon to `--wpp-opacity-40`, sets `aria-disabled` and takes the
     * tab out of the tab order; a click no longer emits `wppChangeTabControlItem`. A selected tab
     * keeps its selected colour.
     */
    disabled?: boolean;
    /**
     * An icon before the label, named by its tag (`wpp-icon-filter`): 20 px, 8 px from the text and
     * coloured like it in every state. A name this library has no icon for shows nothing.
     */
    icon?: `wpp-icon-${string}`;
    /**
     * Emitted when the tab loses focus; `detail` is the browser's `blur` event.
     */
    onWppBlur?: (event: WppTabCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when the tab is clicked, unless it is disabled, with `{ value }`. It does not select
     * the tab: set `active` for that.
     */
    onWppChangeTabControlItem?: (event: WppTabCustomEvent<TabChangeEventDetail>) => void;
    /**
     * Emitted when the tab gets focus; `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppTabCustomEvent<FocusEvent>) => void;
    /**
     * `md`: a 40 px tall tab with 8 px side padding. `sm`: 36 px tall with 4 px side padding. The
     * 14 px label is the same in both.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'md' | 'sm';
    /**
     * Identifies the tab: it becomes the root's `id`, and `wppChangeTabControlItem` sends it. Must
     * be unique on the page.
     */
    value: string;
}
/**
 * The component's props: its own props (`JSX.WppTab`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTabProps extends WppTabOwnProps, Omit<WppBaseProps<HTMLWppTabElement>, keyof WppTabOwnProps> {
}
/** The own props as the element exposes them (`Components.WppTab`). */
interface WppTabElementProps {
    /**
     * If the component is active.
     */
    active: boolean;
    /**
     * Grouped ARIA props (explicit picks only). tab: { label?, describedby?, controls? }
     */
    ariaProps?: WppTabAriaProps;
    /**
     * Defines the number of elements within a specific item.
     */
    counter: number;
    /**
     * If the component is disabled.
     */
    disabled: boolean;
    /**
     * Defines the icon that will be displayed in the tab. Must be an icon from the WPP library. Example: `wpp-icon-pie-chart`.
     */
    icon: `wpp-icon-${string}`;
    /**
     * Indicates tabs size
     */
    size: 'md' | 'sm';
    /**
     * Indicates value of the item (must be unique)
     */
    value: string;
}
/** The event an `onWpp*` prop of `WppTab` receives: its `detail`, dispatched on the element. */
export interface WppTabCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppTabElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTab` (`JSX.WppTab`, `docs/api/README.md` §1). */
        interface WppTab extends WppTabOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTab`); `HTMLWppTabElement` extends it. */
        interface WppTab extends Readonly<WppTabElementProps> {
        }
    }
}
declare global {
    /** What a `WppTab` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTabElement extends WppElement<Components.WppTab> {
    }
}
export {};
