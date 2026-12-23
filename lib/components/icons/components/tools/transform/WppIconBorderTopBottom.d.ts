import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderTopBottom extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderTopBottom extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderTopBottom` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderTopBottomElement extends WppElement<Components.WppIconBorderTopBottom> {
    }
}
/**
 * WppIconBorderTopBottom — Side=Top+Bottom icon (Figma Side=Top+Bottom).
 *
 * Figma: node 15501:725 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderTopBottom: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderTopBottomElement> & import("react").RefAttributes<HTMLWppIconBorderTopBottomElement>>;
export default WppIconBorderTopBottom;
