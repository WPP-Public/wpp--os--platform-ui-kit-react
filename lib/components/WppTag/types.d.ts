/**
 * The public types of `wpp-tag` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, RangeOf } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-tag`, all optional — published as `JSX.WppTag`. */
interface WppTagOwnProps {
    /**
     * The text in the tag: 12 px medium (body-xs-accent) on a 24 px high tag, 6 px from each side. A label
     * wider than the tag (give it a `max-width`) ends in an ellipsis and shows in full in a tooltip on
     * hover and keyboard focus.
     */
    label?: string;
    /**
     * tippy.js options for the tooltip a cut label shows (`placement`, `delay` ...), over the
     * tooltip's own - every option is listed at `https://atomiks.github.io/tippyjs/v6/all-props/`.
     */
    tooltipConfig?: DropdownConfig;
    /**
     * The tag's colour. `neutral`: a `--wpp-color-background-secondary` fill. `warning`, `positive`,
     * `negative`: the `--wpp-color-background-<status>-subtlest` fills. `Cat-1` ... `Cat-9`: the
     * `--wpp-color-dataviz-cat-<n>-subtle` colours at 40%. Unset: no fill.
     */
    variant?: 'neutral' | 'warning' | 'positive' | 'negative' | `Cat-${Exclude<RangeOf<9>, 0>}`;
}
/** The `@internal` props: on the element, never in `JSX.WppTag` — for this library's own components to pass. */
interface WppTagInternalProps {
    /**
     * Defines the tag disabled state.
     */
    disabled?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppTag`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTagProps extends WppTagOwnProps, WppTagInternalProps, Omit<WppBaseProps<HTMLWppTagElement>, keyof WppTagOwnProps | keyof WppTagInternalProps> {
}
/** The own props as the element exposes them (`Components.WppTag`). */
interface WppTagElementProps {
    /**
     * Defines the tag disabled state.
     */
    disabled: boolean;
    /**
     * Defines the tag label.
     */
    label?: string;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines the tag style.
     */
    variant?: 'neutral' | 'warning' | 'positive' | 'negative' | `Cat-${Exclude<RangeOf<9>, 0>}`;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTag` (`JSX.WppTag`, `docs/api/README.md` §1). */
        interface WppTag extends WppTagOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTag`); `HTMLWppTagElement` extends it. */
        interface WppTag extends Readonly<WppTagElementProps> {
        }
    }
}
declare global {
    /** What a `WppTag` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTagElement extends WppElement<Components.WppTag> {
    }
}
export {};
