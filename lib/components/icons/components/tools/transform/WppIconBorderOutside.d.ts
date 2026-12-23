import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderOutside extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderOutside extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderOutside` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderOutsideElement extends WppElement<Components.WppIconBorderOutside> {
    }
}
/**
 * WppIconBorderOutside — Side=Outside icon (Figma Side=Outside).
 *
 * Figma: node 15501:735 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderOutside: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderOutsideElement> & import("react").RefAttributes<HTMLWppIconBorderOutsideElement>>;
export default WppIconBorderOutside;
