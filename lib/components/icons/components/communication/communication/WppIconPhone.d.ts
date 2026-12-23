import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPhone extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPhone extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPhone` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPhoneElement extends WppElement<Components.WppIconPhone> {
    }
}
/**
 * WppIconPhone — Phone icon (Figma Phone).
 *
 * Figma: node 15501:1440 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPhone: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPhoneElement> & import("react").RefAttributes<HTMLWppIconPhoneElement>>;
export default WppIconPhone;
