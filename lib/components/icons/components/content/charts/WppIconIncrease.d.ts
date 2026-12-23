import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIncrease extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIncrease extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIncrease` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIncreaseElement extends WppElement<Components.WppIconIncrease> {
    }
}
/**
 * WppIconIncrease — Increase icon (Figma Increase).
 *
 * Figma: node 15501:1098 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIncrease: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIncreaseElement> & import("react").RefAttributes<HTMLWppIconIncreaseElement>>;
export default WppIconIncrease;
