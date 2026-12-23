import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMobile extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMobile extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMobile` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMobileElement extends WppElement<Components.WppIconMobile> {
    }
}
/**
 * WppIconMobile — Mobile icon (Figma Mobile).
 *
 * Figma: node 16344:1972 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMobile: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMobileElement> & import("react").RefAttributes<HTMLWppIconMobileElement>>;
export default WppIconMobile;
