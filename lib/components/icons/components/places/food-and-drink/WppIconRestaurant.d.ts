import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRestaurant extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRestaurant extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRestaurant` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRestaurantElement extends WppElement<Components.WppIconRestaurant> {
    }
}
/**
 * WppIconRestaurant — Restaurant icon (Figma Restaurant).
 *
 * Figma: node 18278:531 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRestaurant: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRestaurantElement> & import("react").RefAttributes<HTMLWppIconRestaurantElement>>;
export default WppIconRestaurant;
