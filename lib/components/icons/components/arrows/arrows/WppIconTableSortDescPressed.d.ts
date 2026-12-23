import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortElementMembers, WppIconTableSortOwnProps, WppIconTableSortProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSortDescPressed extends WppIconTableSortOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSortDescPressed extends WppIconTableSortElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSortDescPressed` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortDescPressedElement extends WppElement<Components.WppIconTableSortDescPressed> {
    }
}
/**
 * WppIconTableSortDescPressed — the table-sort arrows, sorted descending, pressed (Figma Table sort, Sorted=Descending, State=Pressed). Each arrow takes its own
 * colour, `upArrowColor` and `downArrowColor`, defaulting to this state's (`docs/api/icons.md`,
 * *Icons outside the shared contract*); `WppIconTableSortWrapper` picks the state.
 *
 * Figma: node 15567:56 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSortDescPressed: import("react").ForwardRefExoticComponent<WppIconTableSortProps<HTMLWppIconTableSortDescPressedElement> & import("react").RefAttributes<HTMLWppIconTableSortDescPressedElement>>;
export default WppIconTableSortDescPressed;
