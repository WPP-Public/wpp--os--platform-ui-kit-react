/**
 * The public types of `wpp-data-viz-legend` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-data-viz-legend`, all optional — published as `JSX.WppDataVizLegend`. */
interface WppDataVizLegendOwnProps {
    /**
     * The dot's fill, a theme colour as `var(--wpp-...)`. Default
     * `var(--wpp-color-dataviz-cat-1)`, the first categorical
     * data-viz colour - match it to the series the legend names.
     */
    color?: `var(--wpp-${string})`;
    /**
     * Fades the whole item - dot and label - to 40% opacity (`--wpp-opacity-40`), keeping its idle
     * colours. Hovering no longer darkens the label.
     */
    disabled?: boolean;
    /**
     * The text beside the 12 x 12 px dot, in `body-xs-base` type, 6 px from it. Without it (or empty) only
     * the dot renders.
     */
    label?: string;
}
/**
 * The component's props: its own props (`JSX.WppDataVizLegend`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppDataVizLegendProps extends WppDataVizLegendOwnProps, Omit<WppBaseProps<HTMLWppDataVizLegendElement>, keyof WppDataVizLegendOwnProps> {
}
/** The own props as the element exposes them (`Components.WppDataVizLegend`). */
interface WppDataVizLegendElementProps {
    color?: `var(--wpp-${string})`;
    disabled: boolean;
    label?: string;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppDataVizLegend` (`docs/api/README.md` §1). */
        interface WppDataVizLegend extends WppDataVizLegendOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppDataVizLegend`); `HTMLWppDataVizLegendElement` extends it. */
        interface WppDataVizLegend extends Readonly<WppDataVizLegendElementProps> {
        }
    }
}
declare global {
    /** What a `WppDataVizLegend` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppDataVizLegendElement extends WppElement<Components.WppDataVizLegend> {
    }
}
export {};
