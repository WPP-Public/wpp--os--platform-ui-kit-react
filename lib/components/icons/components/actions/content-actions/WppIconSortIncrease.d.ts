import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSortIncrease extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSortIncrease extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSortIncrease` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSortIncreaseElement extends WppElement<Components.WppIconSortIncrease> {
    }
}
/**
 * WppIconSortIncrease — Sort ascending / increasing order icon.
 *
 * Figma: node 15501:2018 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSortIncrease: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSortIncreaseElement> & import("react").RefAttributes<HTMLWppIconSortIncreaseElement>>;
export default WppIconSortIncrease;
