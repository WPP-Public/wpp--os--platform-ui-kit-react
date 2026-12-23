import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShapes extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShapes extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShapes` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShapesElement extends WppElement<Components.WppIconShapes> {
    }
}
/**
 * WppIconShapes — Multiple Shapes icon (Figma Multiple Shapes).
 *
 * Figma: node 15501:1243 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShapes: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShapesElement> & import("react").RefAttributes<HTMLWppIconShapesElement>>;
export default WppIconShapes;
