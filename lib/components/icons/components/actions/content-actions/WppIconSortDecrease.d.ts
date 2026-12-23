import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSortDecrease extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSortDecrease extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSortDecrease` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSortDecreaseElement extends WppElement<Components.WppIconSortDecrease> {
    }
}
/**
 * WppIconSortDecrease — Sort descending / decreasing order icon.
 *
 * Figma: node 15501:2020 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSortDecrease: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSortDecreaseElement> & import("react").RefAttributes<HTMLWppIconSortDecreaseElement>>;
export default WppIconSortDecrease;
