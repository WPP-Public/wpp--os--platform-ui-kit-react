/**
 * The public types of `wpp-dropdown-menu` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-dropdown-menu`, all optional — published as `JSX.WppDropdownMenu`. */
interface WppDropdownMenuOwnProps {
    /**
     * Puts the open menu inside the component, after the trigger, instead of at the end of the page -
     * for a menu in a container that must hold it (a modal, a scrolling panel). It shows in the same place.
     */
    appendToListWrapper?: boolean;
    /**
     * ARIA attributes for the trigger - each key becomes its `aria-*` attribute, on the native control of
     * one of this library's components (a `WppRegularButton`'s button). `haspopup` is `menu` unless set, and
     * `expanded` always follows the menu.
     */
    ariaProps?: AriaProps;
    /**
     * The tippy.js options of the menu's popup (https://atomiks.github.io/tippyjs/v6/all-props/), over the
     * menu's own: it opens 4 px below the trigger's start on a click (a submenu: beside its row, on hover
     * or focus). `onShow`, `onHide` and `onMount` run beside the menu's own handling.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * A class on the menu's list (the `.wpp-list` box in the popup), for an app's own global CSS:
     * `.wpp-list.my-menu { ... }`. Draws nothing on its own.
     */
    externalClass?: string;
    /**
     * The menu's width as a CSS length (`'240px'`); its items fill it. `'auto'`: as wide as its items
     * need. At most 350 px either way.
     */
    listWidth?: 'auto' | string;
    /**
     * Fires once focus has left both the trigger and the open menu - not when it moves between them.
     */
    onWppBlur?: (event: WppDropdownMenuCustomEvent<void>) => void;
    /**
     * Fires when the trigger takes focus from outside the component; `detail` is the browser's `focus` event.
     */
    onWppFocus?: (event: WppDropdownMenuCustomEvent<FocusEvent>) => void;
}
/** Internal props: on the element, never in `JSX.WppDropdownMenu` — for this library's own components to pass. */
interface WppDropdownMenuInternalProps {
    /**
     * Defines if the trigger element should act as a button and open the dropdown on click. This property is used for cases when a list-item is passed as the trigger-element, like in the `chat-input` component
     */
    isBtnTrigger?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppDropdownMenu`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppDropdownMenuProps extends WppDropdownMenuOwnProps, WppDropdownMenuInternalProps, Omit<WppBaseProps<HTMLWppDropdownMenuElement>, keyof WppDropdownMenuOwnProps | keyof WppDropdownMenuInternalProps> {
}
/** The own props as the element exposes them (`Components.WppDropdownMenu`). */
interface WppDropdownMenuElementProps {
    /**
     * If `true`, the dropdown menu's content will be appended to the `.wpp-list-wrapper`
     */
    appendToListWrapper: boolean;
    /**
     * Contains the button `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * Add an external class to the dropdown list. This class will be applied to the list wrapper that placed in tippy box that appended to the body. To add some properties to this class you have to add this class to global styles, for example .wpp-dropdown-menu.external-class-name {  ... }
     */
    externalClass: string;
    /**
     * Defines if the trigger element should act as a button and open the dropdown on click. This property is used for cases when a list-item is passed as the trigger-element, like in the `chat-input` component
     */
    isBtnTrigger: boolean;
    /**
     * Defines the context menu width. The maximum width of the menu is 350px.
     */
    listWidth: 'auto' | string;
}
/** The event an `onWpp*` prop of `WppDropdownMenu` receives: its `detail`, dispatched on the element. */
export interface WppDropdownMenuCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppDropdownMenuElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppDropdownMenu`, this library's `JSX.WppDropdownMenu` (`docs/api/README.md` §1). */
        interface WppDropdownMenu extends WppDropdownMenuOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppDropdownMenu`); `HTMLWppDropdownMenuElement` extends it. */
        interface WppDropdownMenu extends Readonly<WppDropdownMenuElementProps> {
        }
    }
}
declare global {
    /** What a `WppDropdownMenu` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppDropdownMenuElement extends WppElement<Components.WppDropdownMenu> {
    }
}
export {};
