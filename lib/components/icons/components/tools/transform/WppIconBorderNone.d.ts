import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderNone extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderNone extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderNone` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderNoneElement extends WppElement<Components.WppIconBorderNone> {
    }
}
/**
 * WppIconBorderNone — Side=None icon (Figma Side=None).
 *
 * Figma: node 15501:737 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderNone: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderNoneElement> & import("react").RefAttributes<HTMLWppIconBorderNoneElement>>;
export default WppIconBorderNone;
