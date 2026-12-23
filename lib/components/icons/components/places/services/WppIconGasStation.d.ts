import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconGasStation extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconGasStation extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconGasStation` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconGasStationElement extends WppElement<Components.WppIconGasStation> {
    }
}
/**
 * WppIconGasStation — Gas Station icon (Figma Gas Station).
 *
 * Figma: node 18278:610 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconGasStation: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconGasStationElement> & import("react").RefAttributes<HTMLWppIconGasStationElement>>;
export default WppIconGasStation;
