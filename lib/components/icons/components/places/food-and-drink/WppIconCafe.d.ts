import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCafe extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCafe extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCafe` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCafeElement extends WppElement<Components.WppIconCafe> {
    }
}
/**
 * WppIconCafe — Cafe icon (Figma Cafe).
 *
 * Figma: node 18278:526 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCafe: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCafeElement> & import("react").RefAttributes<HTMLWppIconCafeElement>>;
export default WppIconCafe;
