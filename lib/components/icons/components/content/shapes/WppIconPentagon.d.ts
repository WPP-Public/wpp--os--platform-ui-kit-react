import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPentagon extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPentagon extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPentagon` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPentagonElement extends WppElement<Components.WppIconPentagon> {
    }
}
/**
 * WppIconPentagon — Pentagon icon (Figma Pentagon).
 *
 * Figma: node 15501:1263 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPentagon: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPentagonElement> & import("react").RefAttributes<HTMLWppIconPentagonElement>>;
export default WppIconPentagon;
