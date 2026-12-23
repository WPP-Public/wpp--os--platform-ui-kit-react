import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCast extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCast extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCast` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCastElement extends WppElement<Components.WppIconCast> {
    }
}
/**
 * WppIconCast — Cast icon (Figma Cast).
 *
 * Figma: node 15501:261 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCast: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCastElement> & import("react").RefAttributes<HTMLWppIconCastElement>>;
export default WppIconCast;
