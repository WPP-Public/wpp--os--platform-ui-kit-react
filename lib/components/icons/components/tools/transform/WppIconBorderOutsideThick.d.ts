import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderOutsideThick extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderOutsideThick extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderOutsideThick` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderOutsideThickElement extends WppElement<Components.WppIconBorderOutsideThick> {
    }
}
/**
 * WppIconBorderOutsideThick — Side=Outside Thick icon (Figma Side=Outside Thick).
 *
 * Figma: node 15501:739 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderOutsideThick: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderOutsideThickElement> & import("react").RefAttributes<HTMLWppIconBorderOutsideThickElement>>;
export default WppIconBorderOutsideThick;
