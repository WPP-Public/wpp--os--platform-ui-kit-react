import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderLeftRight extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderLeftRight extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderLeftRight` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderLeftRightElement extends WppElement<Components.WppIconBorderLeftRight> {
    }
}
/**
 * WppIconBorderLeftRight — Side=Left+Right icon (Figma Side=Left+Right).
 *
 * Figma: node 15501:723 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderLeftRight: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderLeftRightElement> & import("react").RefAttributes<HTMLWppIconBorderLeftRightElement>>;
export default WppIconBorderLeftRight;
