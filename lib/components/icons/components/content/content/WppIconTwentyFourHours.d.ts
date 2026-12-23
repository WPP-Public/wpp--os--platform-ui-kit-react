import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTwentyFourHours extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTwentyFourHours extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTwentyFourHours` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTwentyFourHoursElement extends WppElement<Components.WppIconTwentyFourHours> {
    }
}
/**
 * WppIconTwentyFourHours — Twenty-four Hours icon (Figma Twenty-four Hours).
 *
 * Figma: node 15501:904 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTwentyFourHours: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTwentyFourHoursElement> & import("react").RefAttributes<HTMLWppIconTwentyFourHoursElement>>;
export default WppIconTwentyFourHours;
