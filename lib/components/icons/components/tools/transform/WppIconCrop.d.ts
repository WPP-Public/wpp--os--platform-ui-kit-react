import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCrop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCrop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCrop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCropElement extends WppElement<Components.WppIconCrop> {
    }
}
/**
 * WppIconCrop — Crop icon (Figma Crop).
 *
 * Figma: node 15501:581 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCrop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCropElement> & import("react").RefAttributes<HTMLWppIconCropElement>>;
export default WppIconCrop;
