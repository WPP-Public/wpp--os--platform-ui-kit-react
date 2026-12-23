import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTriangle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTriangle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTriangle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTriangleElement extends WppElement<Components.WppIconTriangle> {
    }
}
/**
 * WppIconTriangle — Triangle icon (Figma Triangle).
 *
 * Figma: node 15501:1267 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTriangle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTriangleElement> & import("react").RefAttributes<HTMLWppIconTriangleElement>>;
export default WppIconTriangle;
