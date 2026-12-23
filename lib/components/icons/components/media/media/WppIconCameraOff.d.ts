import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCameraOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCameraOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCameraOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCameraOffElement extends WppElement<Components.WppIconCameraOff> {
    }
}
/**
 * WppIconCameraOff — Camera, State=Off icon (Figma Camera, State=Off).
 *
 * Figma: node 15501:496 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCameraOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCameraOffElement> & import("react").RefAttributes<HTMLWppIconCameraOffElement>>;
export default WppIconCameraOff;
