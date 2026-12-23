import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCookies extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCookies extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCookies` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCookiesElement extends WppElement<Components.WppIconCookies> {
    }
}
/**
 * WppIconCookies — Cookies icon (Figma Cookies).
 *
 * Figma: node 15501:318 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCookies: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCookiesElement> & import("react").RefAttributes<HTMLWppIconCookiesElement>>;
export default WppIconCookies;
