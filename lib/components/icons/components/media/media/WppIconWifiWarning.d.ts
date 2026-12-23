import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconWifiWarning extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconWifiWarning extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconWifiWarning` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconWifiWarningElement extends WppElement<Components.WppIconWifiWarning> {
    }
}
/**
 * WppIconWifiWarning — WiFi Warning icon (Figma WiFi Warning).
 *
 * Figma: node 15501:376 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconWifiWarning: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconWifiWarningElement> & import("react").RefAttributes<HTMLWppIconWifiWarningElement>>;
export default WppIconWifiWarning;
