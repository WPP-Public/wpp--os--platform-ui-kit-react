import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconGallery extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconGallery extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconGallery` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconGalleryElement extends WppElement<Components.WppIconGallery> {
    }
}
/**
 * WppIconGallery — Gallery icon (Figma Gallery).
 *
 * Figma: node 15501:1047 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconGallery: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconGalleryElement> & import("react").RefAttributes<HTMLWppIconGalleryElement>>;
export default WppIconGallery;
