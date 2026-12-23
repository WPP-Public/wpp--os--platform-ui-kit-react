import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconParking extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconParking extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconParking` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconParkingElement extends WppElement<Components.WppIconParking> {
    }
}
/**
 * WppIconParking — Parking icon (Figma Parking).
 *
 * Figma: node 18278:695 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconParking: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconParkingElement> & import("react").RefAttributes<HTMLWppIconParkingElement>>;
export default WppIconParking;
