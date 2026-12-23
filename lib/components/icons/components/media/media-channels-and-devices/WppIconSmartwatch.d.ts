import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSmartwatch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSmartwatch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSmartwatch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSmartwatchElement extends WppElement<Components.WppIconSmartwatch> {
    }
}
/**
 * WppIconSmartwatch — Smartwatch icon (Figma Smartwatch).
 *
 * Figma: node 16344:1973 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSmartwatch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSmartwatchElement> & import("react").RefAttributes<HTMLWppIconSmartwatchElement>>;
export default WppIconSmartwatch;
