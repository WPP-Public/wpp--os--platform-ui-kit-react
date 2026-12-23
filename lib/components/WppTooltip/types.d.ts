/**
 * The public types of `wpp-tooltip` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type TooltipThemeTypes = 'light' | 'dark';
export interface TooltipProps {
    header?: string;
    text?: string;
    value?: string;
    error?: boolean;
    warning?: boolean;
    theme?: TooltipThemeTypes;
    config?: DropdownConfig;
    externalClass?: string;
}
export interface ArrowBgColor {
    dark?: string;
    light?: string;
    error?: string;
    warning?: string;
}
export type ReferenceComponentElement = HTMLElement & {
    ariaProps: AriaProps;
};
/** The props of `wpp-tooltip`, all optional — published as `JSX.WppTooltip`. */
interface WppTooltipOwnProps {
    /**
     * ARIA attributes for the anchor. `label` names it (as an image, unless `role` says otherwise) -
     * for an anchor with no text of its own; `describedby` becomes the id of the tooltip's message.
     * While the tooltip shows, the anchor's control is described by it on its own.
     */
    ariaProps?: AriaProps;
    /**
     * tippy.js options for the popup (`https://atomiks.github.io/tippyjs/v6/all-props/`): `placement`
     * (`top`), `trigger` (`mouseenter focus`), `offset`, `appendTo`, `onShow` ... `allowHTML: true`
     * shows the `tooltip-content` slot instead of `header`, `text` and `value`. The show and hide
     * delays (500 and 30 ms) and durations are fixed.
     */
    config?: DropdownConfig;
    /**
     * `auto`: the popup fits its content, up to 350 px wide. A CSS width (`240px`) fixes it at that
     * width.
     */
    dropdownWidth?: 'auto' | string;
    /**
     * An error tooltip: a light red box with an error icon before the message, whatever the `theme`.
     * With `warning` too, the box takes the warning colour and the icon stays the error one.
     */
    error?: boolean;
    /**
     * A class for the popup's box, `.tooltip-wrapper`. The popup is rendered at the end of the page,
     * outside the component, so style it from global CSS: `.tooltip-wrapper.my-class { ... }`.
     */
    externalClass?: string;
    /**
     * A title right above the message, 16 px medium. With it the box has 8 x 12 px padding, and the
     * message is drawn muted in the `light` theme and in error and warning tooltips.
     */
    header?: string;
    /**
     * The message. Each line break (`\n`) starts a new line. On its own it sits in a box with
     * 6 x 8 px padding and 6 px corners.
     */
    text?: string;
    /**
     * `dark`: a `--wpp-color-background-inverse` box with `--wpp-color-foreground-inverse` text. `light`: a
     * `--wpp-color-background-elevated` box at 96 % opacity with `--wpp-color-foreground-primary` text. Not the
     * page's theme.
     */
    theme?: TooltipThemeTypes;
    /**
     * A value row under the message, in medium weight: the message becomes its label, muted in the
     * `light` theme and in error and warning tooltips. With it the box has 6 x 12 px padding.
     */
    value?: string;
    /**
     * A warning tooltip: a light orange box with a warning icon before the message, whatever the
     * `theme`.
     */
    warning?: boolean;
    /**
     * How long words wrap: `break-word` breaks a word only when it does not fit, hyphenated where the
     * language allows; `break-all` breaks anywhere, with no hyphen; `auto-phrase` keeps phrases
     * together where the browser can.
     */
    wordBreak?: 'break-word' | 'break-all' | 'auto-phrase';
}
/** The `@internal` props: on the element, never in `JSX.WppTooltip` — for this library's own components to pass. */
interface WppTooltipInternalProps {
    /**
     * If set, makes the tooltip anchor focusable. Default is false.
     */
    anchorTabIndex?: number;
    /**
     * If set, disables the tooltip.
     */
    disabled?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppTooltip`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTooltipProps extends WppTooltipOwnProps, WppTooltipInternalProps, Omit<WppBaseProps<HTMLWppTooltipElement>, keyof WppTooltipOwnProps | keyof WppTooltipInternalProps> {
}
/** The own props as the element exposes them (`Components.WppTooltip`). */
interface WppTooltipElementProps {
    /**
     * If set, makes the tooltip anchor focusable. Default is false.
     */
    anchorTabIndex: number;
    /**
     * Contains the button `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    config: DropdownConfig;
    /**
     * If set, disables the tooltip.
     */
    disabled: boolean;
    /**
     * Defines the dropdown's width. The maximum width of the dropdown is 350px.
     */
    dropdownWidth: 'auto' | string;
    /**
     * If the tooltip is styled as an error.
     */
    error: boolean;
    /**
     * Add an external class to the tooltip wrapper. This class will be applied to this wrapper that placed in tippy box that appended to the body. To add some properties to this class you have to add this class to global styles, for example .tooltip-wrapper.external-class-name {  ... }
     */
    externalClass: string;
    /**
     * Defines the tooltip title.
     */
    header?: string;
    /**
     * Defines the main tooltip message.
     */
    text?: string;
    /**
     * Defines the tooltip theme.
     */
    theme: TooltipThemeTypes;
    /**
     * If set, adds a value row under the main message.
     */
    value?: string;
    /**
     * If the tooltip is styled as a warning.
     */
    warning: boolean;
    /**
     * Sets the word breaking behaviour. By default, it is "break-word", meaning the words will be broken if there is not enough space and a hyphen ("-") is added. The other option is "break-all", which breaks the word but does not add the hyphen.
     */
    wordBreak?: 'break-word' | 'break-all' | 'auto-phrase';
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTooltip` (`docs/api/README.md` §1). */
        interface WppTooltip extends WppTooltipOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTooltip`); `HTMLWppTooltipElement` extends it. */
        interface WppTooltip extends Readonly<WppTooltipElementProps> {
        }
    }
}
declare global {
    /** What a `WppTooltip` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTooltipElement extends WppElement<Components.WppTooltip> {
    }
}
export {};
