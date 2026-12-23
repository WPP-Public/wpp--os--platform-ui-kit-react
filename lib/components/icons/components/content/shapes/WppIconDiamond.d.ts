import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDiamond extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDiamond extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDiamond` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDiamondElement extends WppElement<Components.WppIconDiamond> {
    }
}
/**
 * WppIconDiamond — Diamond icon (Figma Diamond).
 *
 * Figma: node 15501:1279 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDiamond: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDiamondElement> & import("react").RefAttributes<HTMLWppIconDiamondElement>>;
export default WppIconDiamond;
