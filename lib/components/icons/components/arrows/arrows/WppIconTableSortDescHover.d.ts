import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortElementMembers, WppIconTableSortOwnProps, WppIconTableSortProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSortDescHover extends WppIconTableSortOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSortDescHover extends WppIconTableSortElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSortDescHover` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortDescHoverElement extends WppElement<Components.WppIconTableSortDescHover> {
    }
}
/**
 * WppIconTableSortDescHover — the table-sort arrows, sorted descending, hovered (Figma Table sort, Sorted=Descending, State=Hover). Each arrow takes its own
 * colour, `upArrowColor` and `downArrowColor`, defaulting to this state's (`docs/api/icons.md`,
 * *Icons outside the shared contract*); `WppIconTableSortWrapper` picks the state.
 *
 * Figma: node 15567:53 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSortDescHover: import("react").ForwardRefExoticComponent<WppIconTableSortProps<HTMLWppIconTableSortDescHoverElement> & import("react").RefAttributes<HTMLWppIconTableSortDescHoverElement>>;
export default WppIconTableSortDescHover;
