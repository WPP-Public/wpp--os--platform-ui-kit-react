import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconColumnsThree extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconColumnsThree extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconColumnsThree` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconColumnsThreeElement extends WppElement<Components.WppIconColumnsThree> {
    }
}
/**
 * WppIconColumnsThree — Amount=3 icon (Figma Amount=3).
 *
 * Figma: node 21089:902 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconColumnsThree: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconColumnsThreeElement> & import("react").RefAttributes<HTMLWppIconColumnsThreeElement>>;
export default WppIconColumnsThree;
