import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBounce extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBounce extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBounce` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBounceElement extends WppElement<Components.WppIconBounce> {
    }
}
/**
 * WppIconBounce — Bounce icon (Figma Bounce).
 *
 * Figma: node 15501:1509 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBounce: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBounceElement> & import("react").RefAttributes<HTMLWppIconBounceElement>>;
export default WppIconBounce;
