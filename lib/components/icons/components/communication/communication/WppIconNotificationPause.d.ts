import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNotificationPause extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNotificationPause extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNotificationPause` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNotificationPauseElement extends WppElement<Components.WppIconNotificationPause> {
    }
}
/**
 * WppIconNotificationPause — Notification, Type=Pause icon (Figma Notification, Type=Pause).
 *
 * Figma: node 17861:140 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNotificationPause: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNotificationPauseElement> & import("react").RefAttributes<HTMLWppIconNotificationPauseElement>>;
export default WppIconNotificationPause;
