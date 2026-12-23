import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortElementMembers, WppIconTableSortOwnProps, WppIconTableSortProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSortDesc extends WppIconTableSortOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSortDesc extends WppIconTableSortElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSortDesc` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortDescElement extends WppElement<Components.WppIconTableSortDesc> {
    }
}
/**
 * WppIconTableSortDesc — the table-sort arrows, sorted descending (Figma Table sort, Sorted=Descending, State=Idle). Each arrow takes its own
 * colour, `upArrowColor` and `downArrowColor`, defaulting to this state's (`docs/api/icons.md`,
 * *Icons outside the shared contract*); `WppIconTableSortWrapper` picks the state.
 *
 * Figma: node 15567:50 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSortDesc: import("react").ForwardRefExoticComponent<WppIconTableSortProps<HTMLWppIconTableSortDescElement> & import("react").RefAttributes<HTMLWppIconTableSortDescElement>>;
export default WppIconTableSortDesc;
