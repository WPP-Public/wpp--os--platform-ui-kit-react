import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCellularData3g extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCellularData3g extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCellularData3g` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCellularData3gElement extends WppElement<Components.WppIconCellularData3g> {
    }
}
/**
 * WppIconCellularData3g — Cellular Data 3G icon (Figma Cellular Data 3G).
 *
 * Figma: node 15501:364 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCellularData3g: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCellularData3gElement> & import("react").RefAttributes<HTMLWppIconCellularData3gElement>>;
export default WppIconCellularData3g;
