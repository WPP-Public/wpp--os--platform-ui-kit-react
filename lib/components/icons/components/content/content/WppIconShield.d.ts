import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShield extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShield extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShield` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShieldElement extends WppElement<Components.WppIconShield> {
    }
}
/**
 * WppIconShield — Shield icon (Figma Shield).
 *
 * Figma: node 15501:945 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShield: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShieldElement> & import("react").RefAttributes<HTMLWppIconShieldElement>>;
export default WppIconShield;
