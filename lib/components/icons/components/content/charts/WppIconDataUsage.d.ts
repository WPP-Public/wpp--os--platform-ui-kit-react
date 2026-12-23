import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataUsage extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataUsage extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataUsage` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataUsageElement extends WppElement<Components.WppIconDataUsage> {
    }
}
/**
 * WppIconDataUsage — Data Usage icon (Figma Data Usage).
 *
 * Figma: node 15501:1160 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataUsage: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataUsageElement> & import("react").RefAttributes<HTMLWppIconDataUsageElement>>;
export default WppIconDataUsage;
