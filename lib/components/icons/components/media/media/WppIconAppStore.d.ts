import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAppStore extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAppStore extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAppStore` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAppStoreElement extends WppElement<Components.WppIconAppStore> {
    }
}
/**
 * WppIconAppStore — App Store icon (Figma App Store).
 *
 * Figma: node 15501:347 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAppStore: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAppStoreElement> & import("react").RefAttributes<HTMLWppIconAppStoreElement>>;
export default WppIconAppStore;
