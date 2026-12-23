/**
 * The public types of `wpp-label` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { TypographyType } from '../WppTypography/types.js';
export interface LabelLocales {
    optional: string;
    /**
     * Accessible name of the info icon button shown when the label has a description. Optional so that
     * existing `config.locales` objects that only set `optional` keep type-checking.
     */
    showInfo?: string;
}
export interface LabelConfig {
    icon?: string;
    text: string;
    description?: string;
    locales?: LabelLocales;
    labelId?: string;
}
export type LabelTypographyType = Extract<TypographyType, 'body-sm-strong' | 'body-sm-base'>;
/** The props of `wpp-label`, all optional — published as `JSX.WppLabel`. */
interface WppLabelOwnProps {
    /**
     * What the label shows: `text` (nothing renders without it), `icon` (an icon's tag, e.g.
     * `wpp-icon-info-message`, drawn 4 px after the text), `description` (the tooltip shown when that
     * icon is hovered or focused; needs `icon`) and `locales`: `optional` (the word in the brackets,
     * default `Optional`) and `showInfo` (the info icon's name for screen readers, default `Show info`). Its `labelId` is not read - use the `labelId` prop.
     */
    config?: LabelConfig;
    /**
     * Not read: the tooltip shows `config.description`. Kept for compatibility.
     */
    description?: string;
    /**
     * Shows a `not-allowed` cursor over the text and takes the info icon out of the tab order (it is
     * then no button). The label looks the same.
     */
    disabled?: boolean;
    /**
     * The `id` of the form control this label names: clicking the label focuses it, and screen
     * readers announce the label's text as its name. Only on the default `label` element.
     */
    htmlFor?: string;
    /**
     * The `id` of the element holding the text and the icon - for a control's `aria-labelledby`.
     */
    labelId?: string;
    /**
     * Adds `(Optional)` 4 px after the text, in 14 px regular type. The word comes from
     * `config.locales.optional`.
     */
    optional?: boolean;
    /**
     * The info icon's tooltip options (tippy.js, `https://atomiks.github.io/tippyjs/v6/all-props/`).
     * Default `{ popperOptions: { strategy: 'fixed' } }`. `tabIndex: -1` takes the icon out of the
     * tab order.
     */
    tooltipConfig?: DropdownConfig;
    /**
     * `body-sm-strong` (the default): 14 px medium text in foreground/secondary. `body-sm-base`: 14 px
     * regular text in the default text colour.
     */
    typography?: LabelTypographyType;
}
/** The `@internal` props: on the element, never in `JSX.WppLabel` — for this library's own components to pass. */
interface WppLabelInternalProps {
    /**
     * Define html tag for a text
     */
    tag?: 'label' | 'legend' | string;
}
/**
 * The component's props: its own props (`JSX.WppLabel`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppLabelProps extends WppLabelOwnProps, WppLabelInternalProps, Omit<WppBaseProps<HTMLWppLabelElement>, keyof WppLabelOwnProps | keyof WppLabelInternalProps> {
}
/** The own props as the element exposes them (`Components.WppLabel`). */
interface WppLabelElementProps {
    /**
     * Indicates label config
     */
    config?: LabelConfig;
    /**
     * Indicates description in tooltip when hover on icon
     */
    description?: string;
    /**
     * If the component is disabled. The component will retain its visual styling, but on hover, the cursor will change to `not-allowed`.
     */
    disabled: boolean;
    /**
     * Defines which form element the label is bound to.
     */
    htmlFor?: string;
    /**
     * Optional unique identifier for the label element. Useful for associating the label with form controls or for accessibility purposes.
     */
    labelId?: string;
    /**
     * If **(Optional)** is displayed after the label.
     */
    optional: boolean;
    /**
     * Define html tag for a text
     */
    tag: 'label' | 'legend' | string;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines the label typography style.
     */
    typography: LabelTypographyType;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppLabel`, this library's `JSX.WppLabel` (`docs/api/README.md` §1). */
        interface WppLabel extends WppLabelOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppLabel`); `HTMLWppLabelElement` extends it. */
        interface WppLabel extends Readonly<WppLabelElementProps> {
        }
    }
}
declare global {
    /** What a `WppLabel` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppLabelElement extends WppElement<Components.WppLabel> {
    }
}
export {};
