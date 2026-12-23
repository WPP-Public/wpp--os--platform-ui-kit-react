import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTriangleFill extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTriangleFill extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTriangleFill` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTriangleFillElement extends WppElement<Components.WppIconTriangleFill> {
    }
}
/**
 * WppIconTriangleFill — Filled right-pointing triangle - a tree item's expand arrow (Figma Triangle, Direction=→).
 *
 * Figma: node 15501:1590 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTriangleFill: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTriangleFillElement> & import("react").RefAttributes<HTMLWppIconTriangleFillElement>>;
export default WppIconTriangleFill;
