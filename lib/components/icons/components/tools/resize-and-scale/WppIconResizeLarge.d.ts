import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconResizeLarge extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconResizeLarge extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconResizeLarge` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconResizeLargeElement extends WppElement<Components.WppIconResizeLarge> {
    }
}
/**
 * WppIconResizeLarge — Type=Large icon (Figma Type=Large).
 *
 * Figma: node 15501:813 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconResizeLarge: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconResizeLargeElement> & import("react").RefAttributes<HTMLWppIconResizeLargeElement>>;
export default WppIconResizeLarge;
