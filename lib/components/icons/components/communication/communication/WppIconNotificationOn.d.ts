import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNotificationOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNotificationOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNotificationOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNotificationOnElement extends WppElement<Components.WppIconNotificationOn> {
    }
}
/**
 * WppIconNotificationOn — Notification, Type=On icon (Figma Notification, Type=On).
 *
 * Figma: node 15501:1463 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNotificationOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNotificationOnElement> & import("react").RefAttributes<HTMLWppIconNotificationOnElement>>;
export default WppIconNotificationOn;
