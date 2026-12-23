import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBtc extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBtc extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBtc` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBtcElement extends WppElement<Components.WppIconBtc> {
    }
}
/**
 * WppIconBtc — Bitcoin icon (Figma Bitcoin).
 *
 * Figma: node 16344:1966 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBtc: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBtcElement> & import("react").RefAttributes<HTMLWppIconBtcElement>>;
export default WppIconBtc;
