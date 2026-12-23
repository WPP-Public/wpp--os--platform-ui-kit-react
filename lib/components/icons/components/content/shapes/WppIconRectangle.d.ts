import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRectangle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRectangle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRectangle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRectangleElement extends WppElement<Components.WppIconRectangle> {
    }
}
/**
 * WppIconRectangle — Rectangle icon (Figma Rectangle).
 *
 * Figma: node 15501:1251 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRectangle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRectangleElement> & import("react").RefAttributes<HTMLWppIconRectangleElement>>;
export default WppIconRectangle;
