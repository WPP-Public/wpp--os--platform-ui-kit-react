import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCircle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCircle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCircle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCircleElement extends WppElement<Components.WppIconCircle> {
    }
}
/**
 * WppIconCircle — Circle icon (Figma Circle).
 *
 * Figma: node 15501:1247 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCircle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCircleElement> & import("react").RefAttributes<HTMLWppIconCircleElement>>;
export default WppIconCircle;
