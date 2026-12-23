import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFont extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFont extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFont` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFontElement extends WppElement<Components.WppIconFont> {
    }
}
/**
 * WppIconFont — Font icon (Figma Font).
 *
 * Figma: node 15501:513 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFont: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFontElement> & import("react").RefAttributes<HTMLWppIconFontElement>>;
export default WppIconFont;
