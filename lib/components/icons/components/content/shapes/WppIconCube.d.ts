import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCube extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCube extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCube` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCubeElement extends WppElement<Components.WppIconCube> {
    }
}
/**
 * WppIconCube — Cube icon (Figma Cube).
 *
 * Figma: node 15501:1275 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCube: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCubeElement> & import("react").RefAttributes<HTMLWppIconCubeElement>>;
export default WppIconCube;
