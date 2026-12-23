import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconWifiOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconWifiOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconWifiOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconWifiOffElement extends WppElement<Components.WppIconWifiOff> {
    }
}
/**
 * WppIconWifiOff — WiFi, State=Off icon (Figma WiFi, State=Off).
 *
 * Figma: node 15501:419 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconWifiOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconWifiOffElement> & import("react").RefAttributes<HTMLWppIconWifiOffElement>>;
export default WppIconWifiOff;
