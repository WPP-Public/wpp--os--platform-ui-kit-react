import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNotificationOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNotificationOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNotificationOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNotificationOffElement extends WppElement<Components.WppIconNotificationOff> {
    }
}
/**
 * WppIconNotificationOff — Notification, Type=Off icon (Figma Notification, Type=Off).
 *
 * Figma: node 17861:100 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNotificationOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNotificationOffElement> & import("react").RefAttributes<HTMLWppIconNotificationOffElement>>;
export default WppIconNotificationOff;
