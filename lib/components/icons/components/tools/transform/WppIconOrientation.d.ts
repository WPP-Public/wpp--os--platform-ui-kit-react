import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconOrientation extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconOrientation extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconOrientation` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconOrientationElement extends WppElement<Components.WppIconOrientation> {
    }
}
/**
 * WppIconOrientation — Orientation icon (Figma Orientation).
 *
 * Figma: node 15501:585 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconOrientation: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconOrientationElement> & import("react").RefAttributes<HTMLWppIconOrientationElement>>;
export default WppIconOrientation;
