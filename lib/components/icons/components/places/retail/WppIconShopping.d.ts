import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShopping extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShopping extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShopping` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShoppingElement extends WppElement<Components.WppIconShopping> {
    }
}
/**
 * WppIconShopping — Shopping icon (Figma Shopping).
 *
 * Figma: node 18278:577 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShopping: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShoppingElement> & import("react").RefAttributes<HTMLWppIconShoppingElement>>;
export default WppIconShopping;
