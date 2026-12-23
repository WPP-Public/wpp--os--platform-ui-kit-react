/**
 * The public types of `wpp-grid` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { RangeOf } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type DirectionType = 'column' | 'row' | 'row-reverse' | 'column-reverse';
export type JustifyContentType = 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
export type AlignItemsType = 'flex-start' | 'center' | 'flex-end' | 'baseline' | 'normal';
/** The props of `wpp-grid`, all optional — published as `JSX.WppGrid`. */
interface WppGridOwnProps {
    /**
     * How a `container` lines up items of different heights in a row, as flexbox `align-items`:
     * `normal` (default) stretches each to the row's height; `flex-start`, `center` and `flex-end`
     * place them at its top, middle or bottom; `baseline` lines up their first lines of text. Changes
     * nothing without `container`.
     */
    alignItems?: AlignItemsType;
    /**
     * The width of an `item`, in 24ths of its container's row (`6`: a quarter), at every window
     * width. `'auto'`: as wide as its content. `true`: an equal share of the row's free space, as an
     * item with no size prop at all gets. A breakpoint prop set to a number overrides it from its
     * window width up; one set to `'auto'` or `true`, at every width. `0` sets nothing. Changes
     * nothing without `item`.
     */
    all?: RangeOf<24> | 'auto' | true;
    /**
     * The spacing above and below a `container`'s items, from 1 to 24: each item gets 2 × step² px of
     * padding at its top and bottom (at least 8 px, at most 1% of the width), and the container's
     * negative margins take it back at its edges. Ignored without `rowSpacing`; when left out, it
     * takes `rowSpacing`'s step.
     */
    columnSpacing?: RangeOf<24>;
    /**
     * Makes it a grid container: its `WppGrid` items lay out in a wrapping row, 95% of its parent's
     * width (at most 1812 px) and centred. It is wider by its items' padding on each side and pulled
     * out by negative margins of the same size, so the items' content lines up with that 95% box.
     * Without it, `direction`, `justifyContent`, `alignItems`, the spacing props, `fullWidth`,
     * `fullHeight` and `fluid` change nothing.
     */
    container?: boolean;
    /**
     * The order and axis of a `container`'s items, as flexbox `flex-direction`: `row` (default) left
     * to right, wrapping onto new rows; `row-reverse` right to left; `column` top to bottom;
     * `column-reverse` bottom to top. Changes nothing without `container`.
     */
    direction?: DirectionType;
    /**
     * Makes a `container` fill its parent's width and height: `fullWidth` and `fullHeight` together.
     * Changes nothing without `container`.
     */
    fluid?: boolean;
    /**
     * Makes a `container` as tall as its parent (plus its items' padding above and below, which its
     * negative top margin takes back), so its rows stretch to fill it. The parent needs a set height.
     * Changes nothing without `container`.
     */
    fullHeight?: boolean;
    /**
     * Makes a `container` fill its parent's width, with no 95% or 1812 px limit: it is pulled out by
     * its items' padding on each side, so their content lines up with the parent's edges. Changes
     * nothing without `container`.
     */
    fullWidth?: boolean;
    /**
     * Makes it a grid item, sized by `all` and the breakpoint props and padded by the spacing of the
     * container it sits in (8 px on each side without any). Place it directly inside a `container`:
     * anywhere else it is an inline element, and its width does nothing. It can be a `container` too,
     * for a nested grid.
     */
    item?: boolean;
    /**
     * Where a `container` puts the free space in a row its items do not fill, as flexbox
     * `justify-content`: `flex-start` (default) after them, `flex-end` before them, `center` on both
     * sides, `space-between` between them, `space-around` around each. Changes nothing without
     * `container`.
     */
    justifyContent?: JustifyContentType;
    /**
     * From a 1440 px wide window up: the `item`'s width in 24ths of its container's row, over `all`,
     * `sm` and `md`. `'auto'` (as wide as its content) and `true` (an equal share of the free space)
     * apply at every window width. A number with no other size prop leaves the item
     * unsized and unpadded below that width. Changes nothing without `item`.
     */
    lg?: RangeOf<24> | 'auto' | true;
    /**
     * From a 1366 px wide window up: the `item`'s width in 24ths of its container's row, over `all`
     * and `sm`. `'auto'` (as wide as its content) and `true` (an equal share of the free space) apply
     * at every window width. A number with no other size prop leaves the item unsized
     * and unpadded below that width. Changes nothing without `item`.
     */
    md?: RangeOf<24> | 'auto' | true;
    /**
     * The spacing between a `container`'s items, from 1 to 24: each item gets 2 × step² px of padding
     * at its left and right (at least 8 px, at most 1% of the width), and at its top and bottom
     * unless `columnSpacing` is set; the container's negative margins take it back at its edges.
     * Without it (or `0`), items get 8 px all round and `columnSpacing` is ignored. Items, and grids
     * nested in them, take it from the nearest container that sets it.
     */
    rowSpacing?: RangeOf<24>;
    /**
     * From a 1280 px wide window up: the `item`'s width in 24ths of its container's row, over `all`.
     * `'auto'` (as wide as its content) and `true` (an equal share of the free space) apply at every
     * window width. A number with no other size prop leaves the item unsized and
     * unpadded below that width. Changes nothing without `item`.
     */
    sm?: RangeOf<24> | 'auto' | true;
    /**
     * From a 1920 px wide window up: the `item`'s width in 24ths of its container's row, over `all`,
     * `sm`, `md` and `lg`. `'auto'` (as wide as its content) and `true` (an equal share of the free
     * space) apply at every window width. A number with no other size prop leaves the
     * item unsized and unpadded below that width. Changes nothing without `item`.
     */
    xl?: RangeOf<24> | 'auto' | true;
    /**
     * From a 2220 px wide window up: the `item`'s width in 24ths of its container's row, over every
     * other size prop. `'auto'` (as wide as its content) and `true` (an equal share of the free
     * space) apply at every window width. A number with no other size prop leaves the
     * item unsized and unpadded below that width. Changes nothing without `item`.
     */
    xxl?: RangeOf<24> | 'auto' | true;
}
/**
 * The component's props: its own props (`JSX.WppGrid`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppGridProps extends WppGridOwnProps, Omit<WppBaseProps<HTMLWppGridElement>, keyof WppGridOwnProps> {
}
/** The own props as the element exposes them (`Components.WppGrid`). */
interface WppGridElementProps {
    /**
     * Defines the grid `alignItems`, works the same as `alignItems` in flexbox.
     */
    alignItems: AlignItemsType;
    /**
     * Defines the grid item width for all screen sizes. Takes in a number between **1** and **24**, where **24** is **100%** of the item width. If no value is specified, the grid items take all the available screen width.
     */
    all?: RangeOf<24> | 'auto' | true;
    /**
     * Defines the vertical gap between grid columns. Use only if you have more than one column.
     */
    columnSpacing?: RangeOf<24>;
    /**
     * If the component is a grid container.
     */
    container: boolean;
    /**
     * Defines the grid direction, works the same as flexbox direction.
     */
    direction: DirectionType;
    /**
     * If the container's fluid makes it fill all parent width and height
     */
    fluid: boolean;
    /**
     * If the container's height is at **100%** and the grid content grows to fill the parent block height.
     */
    fullHeight: boolean;
    /**
     * If the container has full width and no margins.
     */
    fullWidth: boolean;
    /**
     * If the component is a grid item. Must be used inside a grid container.
     */
    item: boolean;
    /**
     * Defines the grid `justifyContent` value, works the same as `justifyContent` in flexbox.
     */
    justifyContent: JustifyContentType;
    /**
     * Defines the grid item width for screen size - 1440px. Takes in a number between **1** and **24**, where **24** is **100%** of the item width. If no value is specified, the grid items take all the available screen width.
     */
    lg?: RangeOf<24> | 'auto' | true;
    /**
     * Defines the grid item width for screen size - 1366px. Takes in a number between **1** and **24**, where **24** is **100%** of the item width. If no value is specified, the grid items take all the available screen width.
     */
    md?: RangeOf<24> | 'auto' | true;
    /**
     * Defines the horizontal gap between grid rows. Use only if you have more than one row.
     */
    rowSpacing?: RangeOf<24>;
    /**
     * Defines the grid item width for screen size - 1280px. Takes in a number between **1** and **24**, where **24** is **100%** of the item width. If no value is specified, the grid items take all the available screen width.
     */
    sm?: RangeOf<24> | 'auto' | true;
    /**
     * Defines the grid item width for screen size - 1920px. Takes in a number between **1** and **24**, where **24** is **100%** of the item width. If no value is specified, the grid items take all the available screen width.
     */
    xl?: RangeOf<24> | 'auto' | true;
    /**
     * Defines the grid item width for screen size - 2220px. Takes in a number between **1** and **24**, where **24** is **100%** of the item width. If no value is specified, the grid items take all the available screen width.
     */
    xxl?: RangeOf<24> | 'auto' | true;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppGrid`, this library's `JSX.WppGrid` (`docs/api/README.md` §1). */
        interface WppGrid extends WppGridOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppGrid`); `HTMLWppGridElement` extends it. */
        interface WppGrid extends Readonly<WppGridElementProps> {
        }
    }
}
declare global {
    /** What a `WppGrid` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppGridElement extends WppElement<Components.WppGrid> {
    }
}
export {};
