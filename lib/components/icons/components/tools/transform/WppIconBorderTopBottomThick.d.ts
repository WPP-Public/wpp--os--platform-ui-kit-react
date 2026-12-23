import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderTopBottomThick extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderTopBottomThick extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderTopBottomThick` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderTopBottomThickElement extends WppElement<Components.WppIconBorderTopBottomThick> {
    }
}
/**
 * WppIconBorderTopBottomThick — Side=Top+Bottom Thick icon (Figma Side=Top+Bottom Thick).
 *
 * Figma: node 15501:727 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderTopBottomThick: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderTopBottomThickElement> & import("react").RefAttributes<HTMLWppIconBorderTopBottomThickElement>>;
export default WppIconBorderTopBottomThick;
