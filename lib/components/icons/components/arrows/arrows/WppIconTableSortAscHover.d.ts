import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortElementMembers, WppIconTableSortOwnProps, WppIconTableSortProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSortAscHover extends WppIconTableSortOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSortAscHover extends WppIconTableSortElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSortAscHover` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortAscHoverElement extends WppElement<Components.WppIconTableSortAscHover> {
    }
}
/**
 * WppIconTableSortAscHover — the table-sort arrows, sorted ascending, hovered (Figma Table sort, Sorted=Ascending, State=Hover). Each arrow takes its own
 * colour, `upArrowColor` and `downArrowColor`, defaulting to this state's (`docs/api/icons.md`,
 * *Icons outside the shared contract*); `WppIconTableSortWrapper` picks the state.
 *
 * Figma: node 15567:44 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSortAscHover: import("react").ForwardRefExoticComponent<WppIconTableSortProps<HTMLWppIconTableSortAscHoverElement> & import("react").RefAttributes<HTMLWppIconTableSortAscHoverElement>>;
export default WppIconTableSortAscHover;
