import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNotificationNew extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNotificationNew extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNotificationNew` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNotificationNewElement extends WppElement<Components.WppIconNotificationNew> {
    }
}
/**
 * WppIconNotificationNew — Notification with a new-item dot (Figma Notification, Type=New).
 *
 * Figma: node 15501:1465 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNotificationNew: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNotificationNewElement> & import("react").RefAttributes<HTMLWppIconNotificationNewElement>>;
export default WppIconNotificationNew;
