import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDecrease extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDecrease extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDecrease` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDecreaseElement extends WppElement<Components.WppIconDecrease> {
    }
}
/**
 * WppIconDecrease — Decrease icon (Figma Decrease).
 *
 * Figma: node 15501:1102 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDecrease: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDecreaseElement> & import("react").RefAttributes<HTMLWppIconDecreaseElement>>;
export default WppIconDecrease;
