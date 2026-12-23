import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconResizeSmall extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconResizeSmall extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconResizeSmall` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconResizeSmallElement extends WppElement<Components.WppIconResizeSmall> {
    }
}
/**
 * WppIconResizeSmall — Type=Small icon (Figma Type=Small).
 *
 * Figma: node 15501:811 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconResizeSmall: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconResizeSmallElement> & import("react").RefAttributes<HTMLWppIconResizeSmallElement>>;
export default WppIconResizeSmall;
