import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBicycle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBicycle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBicycle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBicycleElement extends WppElement<Components.WppIconBicycle> {
    }
}
/**
 * WppIconBicycle — Bicycle icon (Figma Bicycle).
 *
 * Figma: node 18278:688 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBicycle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBicycleElement> & import("react").RefAttributes<HTMLWppIconBicycleElement>>;
export default WppIconBicycle;
