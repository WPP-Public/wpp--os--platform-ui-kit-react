import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconOwner extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconOwner extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconOwner` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconOwnerElement extends WppElement<Components.WppIconOwner> {
    }
}
/**
 * WppIconOwner — Owner icon (Figma Owner).
 *
 * Figma: node 15501:228 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconOwner: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconOwnerElement> & import("react").RefAttributes<HTMLWppIconOwnerElement>>;
export default WppIconOwner;
