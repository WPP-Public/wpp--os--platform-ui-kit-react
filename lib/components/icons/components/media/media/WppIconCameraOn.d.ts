import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCameraOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCameraOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCameraOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCameraOnElement extends WppElement<Components.WppIconCameraOn> {
    }
}
/**
 * WppIconCameraOn — Camera, State=On icon (Figma Camera, State=On).
 *
 * Figma: node 15501:494 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCameraOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCameraOnElement> & import("react").RefAttributes<HTMLWppIconCameraOnElement>>;
export default WppIconCameraOn;
