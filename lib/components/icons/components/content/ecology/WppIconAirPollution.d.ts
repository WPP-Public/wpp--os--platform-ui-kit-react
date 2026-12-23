import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAirPollution extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAirPollution extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAirPollution` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAirPollutionElement extends WppElement<Components.WppIconAirPollution> {
    }
}
/**
 * WppIconAirPollution — Air Pollution icon (Figma Air Pollution).
 *
 * Figma: node 20312:382 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAirPollution: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAirPollutionElement> & import("react").RefAttributes<HTMLWppIconAirPollutionElement>>;
export default WppIconAirPollution;
