import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDiversity extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDiversity extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDiversity` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDiversityElement extends WppElement<Components.WppIconDiversity> {
    }
}
/**
 * WppIconDiversity — Diversity icon (Figma Diversity).
 *
 * Figma: node 15501:912 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDiversity: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDiversityElement> & import("react").RefAttributes<HTMLWppIconDiversityElement>>;
export default WppIconDiversity;
