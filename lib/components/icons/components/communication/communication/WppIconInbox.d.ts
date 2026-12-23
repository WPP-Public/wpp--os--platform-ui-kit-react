import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconInbox extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconInbox extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconInbox` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconInboxElement extends WppElement<Components.WppIconInbox> {
    }
}
/**
 * WppIconInbox — Inbox icon (Figma Inbox).
 *
 * Figma: node 15501:1427 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconInbox: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconInboxElement> & import("react").RefAttributes<HTMLWppIconInboxElement>>;
export default WppIconInbox;
