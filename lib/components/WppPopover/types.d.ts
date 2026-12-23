/**
 * The public types of `wpp-popover` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type PopoverShouldCloseOnOutsideClickHandler = (event: Event) => boolean;
export interface PopoverLocalesInterface {
    searchInputPlaceholder: string;
    clearText?: string;
    closeText: string;
    actionsText: string;
}
export interface PopoverClearEventDetail {
    clear: boolean;
}
export interface PopoverInputChangeEventDetail {
    value: string;
    name: string;
}
/** The props of `wpp-popover`, all optional — published as `JSX.WppPopover`. */
interface WppPopoverOwnProps {
    /**
     * The popup's `role` (default `dialog`), `label` (default "Popover"), `labelledby` and
     * `describedby`. Passing it replaces the default, so give a `label` or `labelledby` to keep the popup
     * named. The role also sets the trigger's `aria-haspopup` (`menu`, `listbox`, `tree`, `grid`, `dialog`).
     */
    ariaProps?: AriaProps;
    /**
     * Adds a close button (a secondary icon button with a cross) at the popup's top right. Not shown
     * together with `withSearch`, which takes its place.
     */
    closable?: boolean;
    /**
     * tippy.js options for the popup (`https://atomiks.github.io/tippyjs/v6/all-props/`), over the
     * defaults: opens on a click of the trigger, below its start, 4 px away. Its `onShow`, `onShown`,
     * `onHide`, `onHidden`, `onTrigger` and `onClickOutside` are called too; `onShow` or `onHide`
     * returning `false` cancels.
     */
    config?: DropdownConfig;
    /**
     * The popup's width, any CSS length (`'256px'`). `auto`: as wide as its content.
     */
    dropdownWidth?: 'auto' | string;
    /**
     * A class put on the popup's content box, which is rendered outside the component (in the page's
     * root container): style it from global CSS, `.wpp-popover-content.my-class { ... }`.
     */
    externalClass?: string;
    /**
     * Texts, each with a default: `searchInputPlaceholder` ("Search", also the search field's
     * name), `clearText` ("Clear"), `closeText` ("Close popover", the close button's name) and
     * `actionsText` ("Popover actions", the footer's name).
     */
    locales?: Partial<PopoverLocalesInterface>;
    /**
     * Emitted when the optional Clear action is clicked.
     */
    onWppClear?: (event: WppPopoverCustomEvent<PopoverClearEventDetail>) => void;
    /**
     * Emitted when the value of the search input inside the dropdown changes.
     */
    onWppSearchChange?: (event: WppPopoverCustomEvent<PopoverInputChangeEventDetail>) => void;
    /**
     * Keeps the search when the popup closes. Without it, closing emits `wppSearchChange` with an empty
     * `value`, for the app to clear `searchValue`. Only with `withSearch`.
     */
    persistantSearch?: boolean;
    /**
     * The search field's `name`, also the `name` in `wppSearchChange`'s detail. Empty:
     * `wpp-popover-search`. Only with `withSearch`.
     */
    searchName?: string;
    /**
     * The search field's text. Controlled: update it from `wppSearchChange`. Only with `withSearch`.
     */
    searchValue?: string;
    /**
     * Called with the press outside the popup; returning `false` keeps it open. By default every press
     * outside closes it.
     */
    shouldCloseOnOutsideClick?: PopoverShouldCloseOnOutsideClickHandler;
    /**
     * Adds a footer with a Clear button at its left, which emits `wppClear`. The footer also shows when
     * the `actions` slot has content: 48 px tall for 32 px buttons, under a `--wpp-color-border-tertiary` divider.
     */
    showClearButton?: boolean;
    /**
     * Adds a search field at the top of the popup, focused when it opens, at least 260 px wide. Replaces
     * the close button.
     */
    withSearch?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppPopover`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppPopoverProps extends WppPopoverOwnProps, Omit<WppBaseProps<HTMLWppPopoverElement>, keyof WppPopoverOwnProps> {
}
/** The own props as the element exposes them (`Components.WppPopover`). */
interface WppPopoverElementProps {
    /**
     * Contains the dropdown `aria-` props: `role`, `label`, `labelledby` and `describedby`. Passing this property replaces the default, so provide a `label` (or `labelledby`) to keep the dropdown named.
     */
    ariaProps: AriaProps;
    /**
     * If the popover has cross button on the right-top side.
     */
    closable: boolean;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    config: DropdownConfig;
    /**
     * Defines the dropdown's width. The maximum width of the dropdown is 350px.
     */
    dropdownWidth: 'auto' | string;
    /**
     * Add an external class to the popover. This class will be applied to the list wrapper that placed in tippy box that appended to the body. To add some properties to this class you have to add this class to global styles, for example .wpp-popover.external-class-name {  ... }
     */
    externalClass: string;
    /**
     * Defines the component locale types.
     */
    locales: Partial<PopoverLocalesInterface>;
    /**
     * By default, the search value in the input is cleared once the dropdown is closed. Set to `true` if you need the search value to not be cleared after closing the dropdown. This property should be used together with `this.withSearch` property.
     */
    persistantSearch: boolean;
    /**
     * The name for the input component inside the popover's dropdown. This property should be used together with `this.withSearch` property.
     */
    searchName: string;
    /**
     * Value of the search inside the popover's dropdown. This property should be used together with `this.withSearch` property.
     */
    searchValue: string;
    /**
     * Helper that defines If the popover can be closed by clicking outside of it.
     */
    shouldCloseOnOutsideClick: PopoverShouldCloseOnOutsideClickHandler;
    /**
     * If `true`, renders a Clear action on the left edge of the popover footer.
     */
    showClearButton: boolean;
    /**
     * If the popover has search inside of the dropdown.
     */
    withSearch: boolean;
}
/** The component's ref methods. */
interface WppPopoverMethods {
    /**
     * Method for closing the popover programatically
     */
    closePopover(): Promise<void>;
    /**
     * Method for opening the popover programatically
     */
    openPopover(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppPopover` receives: its `detail`, dispatched on the element. */
export interface WppPopoverCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppPopoverElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppPopover`, this library's `JSX.WppPopover` (`docs/api/README.md` §1). */
        interface WppPopover extends WppPopoverOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppPopover`); `HTMLWppPopoverElement` extends it. */
        interface WppPopover extends Readonly<WppPopoverElementProps>, WppPopoverMethods {
        }
    }
}
declare global {
    /** What a `WppPopover` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppPopoverElement extends WppElement<Components.WppPopover> {
    }
}
export {};
