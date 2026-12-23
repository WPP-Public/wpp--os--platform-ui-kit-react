import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLogout extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLogout extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLogout` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLogoutElement extends WppElement<Components.WppIconLogout> {
    }
}
/**
 * WppIconLogout — Logout icon (Figma Logout).
 *
 * Figma: node 15501:190 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLogout: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLogoutElement> & import("react").RefAttributes<HTMLWppIconLogoutElement>>;
export default WppIconLogout;
