import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconImage extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconImage extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconImage` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconImageElement extends WppElement<Components.WppIconImage> {
    }
}
/**
 * WppIconImage - Image / Picture / Photo icon (Figma: Image, Active=On).
 *
 * Figma: node 15501:483 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media / Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconImage: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconImageElement> & import("react").RefAttributes<HTMLWppIconImageElement>>;
export default WppIconImage;
