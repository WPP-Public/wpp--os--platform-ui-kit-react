import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHeadphones extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHeadphones extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHeadphones` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHeadphonesElement extends WppElement<Components.WppIconHeadphones> {
    }
}
/**
 * WppIconHeadphones — Headphones icon (Figma Headphones).
 *
 * Figma: node 15501:314 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHeadphones: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHeadphonesElement> & import("react").RefAttributes<HTMLWppIconHeadphonesElement>>;
export default WppIconHeadphones;
