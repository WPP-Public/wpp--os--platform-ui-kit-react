import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortElementMembers, WppIconTableSortOwnProps, WppIconTableSortProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSortHover extends WppIconTableSortOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSortHover extends WppIconTableSortElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSortHover` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortHoverElement extends WppElement<Components.WppIconTableSortHover> {
    }
}
/**
 * WppIconTableSortHover — the table-sort arrows, unsorted, hovered (Figma Table sort, Sorted=No, State=Hover). Each arrow takes its own
 * colour, `upArrowColor` and `downArrowColor`, defaulting to this state's (`docs/api/icons.md`,
 * *Icons outside the shared contract*); `WppIconTableSortWrapper` picks the state.
 *
 * Figma: node 15567:35 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSortHover: import("react").ForwardRefExoticComponent<WppIconTableSortProps<HTMLWppIconTableSortHoverElement> & import("react").RefAttributes<HTMLWppIconTableSortHoverElement>>;
export default WppIconTableSortHover;
