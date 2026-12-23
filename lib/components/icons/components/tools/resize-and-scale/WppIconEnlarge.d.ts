import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEnlarge extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEnlarge extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEnlarge` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEnlargeElement extends WppElement<Components.WppIconEnlarge> {
    }
}
/**
 * WppIconEnlarge — Enlarge icon (Figma Enlarge).
 *
 * Figma: node 15501:610 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEnlarge: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEnlargeElement> & import("react").RefAttributes<HTMLWppIconEnlargeElement>>;
export default WppIconEnlarge;
