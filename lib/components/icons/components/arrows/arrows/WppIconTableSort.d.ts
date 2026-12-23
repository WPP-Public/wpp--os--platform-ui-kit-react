import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortElementMembers, WppIconTableSortOwnProps, WppIconTableSortProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSort extends WppIconTableSortOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSort extends WppIconTableSortElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSort` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortElement extends WppElement<Components.WppIconTableSort> {
    }
}
/**
 * WppIconTableSort — the table-sort arrows, unsorted (Figma Table sort, Sorted=No, State=Idle). Each arrow takes its own
 * colour, `upArrowColor` and `downArrowColor`, defaulting to this state's (`docs/api/icons.md`,
 * *Icons outside the shared contract*); `WppIconTableSortWrapper` picks the state.
 *
 * Figma: node 15567:32 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSort: import("react").ForwardRefExoticComponent<WppIconTableSortProps<HTMLWppIconTableSortElement> & import("react").RefAttributes<HTMLWppIconTableSortElement>>;
export default WppIconTableSort;
