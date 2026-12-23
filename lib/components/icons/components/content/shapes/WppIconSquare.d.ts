import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSquare extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSquare extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSquare` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSquareElement extends WppElement<Components.WppIconSquare> {
    }
}
/**
 * WppIconSquare — Square icon (Figma Square).
 *
 * Figma: node 15501:1255 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSquare: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSquareElement> & import("react").RefAttributes<HTMLWppIconSquareElement>>;
export default WppIconSquare;
