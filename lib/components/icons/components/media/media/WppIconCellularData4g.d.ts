import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCellularData4g extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCellularData4g extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCellularData4g` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCellularData4gElement extends WppElement<Components.WppIconCellularData4g> {
    }
}
/**
 * WppIconCellularData4g — Cellular Data 4G icon (Figma Cellular Data 4G).
 *
 * Figma: node 15501:368 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCellularData4g: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCellularData4gElement> & import("react").RefAttributes<HTMLWppIconCellularData4gElement>>;
export default WppIconCellularData4g;
