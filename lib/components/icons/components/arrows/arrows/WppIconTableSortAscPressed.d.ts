import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortElementMembers, WppIconTableSortOwnProps, WppIconTableSortProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSortAscPressed extends WppIconTableSortOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSortAscPressed extends WppIconTableSortElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSortAscPressed` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortAscPressedElement extends WppElement<Components.WppIconTableSortAscPressed> {
    }
}
/**
 * WppIconTableSortAscPressed — the table-sort arrows, sorted ascending, pressed (Figma Table sort, Sorted=Ascending, State=Pressed). Each arrow takes its own
 * colour, `upArrowColor` and `downArrowColor`, defaulting to this state's (`docs/api/icons.md`,
 * *Icons outside the shared contract*); `WppIconTableSortWrapper` picks the state.
 *
 * Figma: node 15567:47 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSortAscPressed: import("react").ForwardRefExoticComponent<WppIconTableSortProps<HTMLWppIconTableSortAscPressedElement> & import("react").RefAttributes<HTMLWppIconTableSortAscPressedElement>>;
export default WppIconTableSortAscPressed;
