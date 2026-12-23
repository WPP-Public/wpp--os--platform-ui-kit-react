import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCameraSwitch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCameraSwitch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCameraSwitch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCameraSwitchElement extends WppElement<Components.WppIconCameraSwitch> {
    }
}
/**
 * WppIconCameraSwitch — Camera Switch icon (Figma Camera Switch).
 *
 * Figma: node 15501:400 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCameraSwitch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCameraSwitchElement> & import("react").RefAttributes<HTMLWppIconCameraSwitchElement>>;
export default WppIconCameraSwitch;
