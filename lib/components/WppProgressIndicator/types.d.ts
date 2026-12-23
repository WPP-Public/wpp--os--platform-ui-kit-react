/**
 * The public types of `wpp-progress-indicator` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-progress-indicator`, all optional — published as `JSX.WppProgressIndicator`. */
interface WppProgressIndicatorOwnProps {
    /**
     * ARIA attributes for the root, which is the progress bar (`role="progressbar"`) - each key
     * becomes its `aria-*` attribute. Always name it: `label`, or `labelledby` pointing at visible text.
     */
    ariaProps?: AriaProps;
    /**
     * With `value` 0, draws the empty track (0%) instead of the indeterminate animation. No effect
     * for any other value.
     */
    forceIntermediateEmptyState?: boolean;
    /**
     * Shows the value as text (`30%`, rounded): 8 px after a bar's track, within its width (the track
     * shortens to make room), or centred in a circle.
     * Never shown while indeterminate.
     */
    isShowPercentage?: boolean;
    /**
     * Progress from 0 to 100, drawn as the filled part of the bar or ring (a value outside is drawn
     * as 0 or 100). Unset, or 0 without `forceIntermediateEmptyState`: indeterminate - a moving
     * segment, and no `aria-valuenow`.
     */
    value?: number;
    /**
     * `bar`: a 4 px high track with 4 px corners, filled from the left. `circle`: a ring 4 px thick,
     * filled clockwise from the top.
     */
    variant?: 'bar' | 'circle';
    /**
     * Width in px. Unset (or 0): a bar fills its container and a circle is 80 x 80 px. A circle's ring
     * scales with it.
     */
    width?: number;
}
/**
 * The component's props: its own props (`JSX.WppProgressIndicator`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppProgressIndicatorProps extends WppProgressIndicatorOwnProps, Omit<WppBaseProps<HTMLWppProgressIndicatorElement>, keyof WppProgressIndicatorOwnProps> {
}
/** The own props as the element exposes them (`Components.WppProgressIndicator`). */
interface WppProgressIndicatorElementProps {
    /**
     * Contains the `aria-` props of the progess-indicator component.
     */
    ariaProps: AriaProps;
    /**
     * If set to `true` and `value` is `0`, the component will show a 0% empty state instead of the indeterminate loading animation.
     */
    forceIntermediateEmptyState?: boolean;
    /**
     * If the loading percentage is displayed.
     */
    isShowPercentage: boolean;
    /**
     * Defines the loading progress. If `undefined`, the loading progress is infinite.
     */
    value?: number;
    /**
     * Defines the progress indicator type.
     */
    variant: 'bar' | 'circle';
    /**
     * Defines the progress indicator width in pixels. If left `undefined`, the linear indicators are **100%** in width, and circle indicators are **80px** by default.
     */
    width?: number;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppProgressIndicator`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppProgressIndicator extends WppProgressIndicatorOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppProgressIndicator`); `HTMLWppProgressIndicatorElement` extends it. */
        interface WppProgressIndicator extends Readonly<WppProgressIndicatorElementProps> {
        }
    }
}
declare global {
    /** What a `WppProgressIndicator` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppProgressIndicatorElement extends WppElement<Components.WppProgressIndicator> {
    }
}
export {};
