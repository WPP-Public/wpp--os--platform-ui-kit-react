import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCameraAdd extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCameraAdd extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCameraAdd` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCameraAddElement extends WppElement<Components.WppIconCameraAdd> {
    }
}
/**
 * WppIconCameraAdd — Camera Add icon (Figma Camera Add).
 *
 * Figma: node 15501:396 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCameraAdd: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCameraAddElement> & import("react").RefAttributes<HTMLWppIconCameraAddElement>>;
export default WppIconCameraAdd;
