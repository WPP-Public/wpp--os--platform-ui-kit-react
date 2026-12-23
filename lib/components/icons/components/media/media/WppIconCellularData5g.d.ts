import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCellularData5g extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCellularData5g extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCellularData5g` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCellularData5gElement extends WppElement<Components.WppIconCellularData5g> {
    }
}
/**
 * WppIconCellularData5g — Cellular Data 5G icon (Figma Cellular Data 5G).
 *
 * Figma: node 15501:372 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCellularData5g: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCellularData5gElement> & import("react").RefAttributes<HTMLWppIconCellularData5gElement>>;
export default WppIconCellularData5g;
