import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconWifiOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconWifiOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconWifiOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconWifiOnElement extends WppElement<Components.WppIconWifiOn> {
    }
}
/**
 * WppIconWifiOn — WiFi, State=On icon (Figma WiFi, State=On).
 *
 * Figma: node 15501:417 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconWifiOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconWifiOnElement> & import("react").RefAttributes<HTMLWppIconWifiOnElement>>;
export default WppIconWifiOn;
