import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSupportChat extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSupportChat extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSupportChat` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSupportChatElement extends WppElement<Components.WppIconSupportChat> {
    }
}
/**
 * WppIconSupportChat — Support Chat icon (Figma Support Chat).
 *
 * Figma: node 15501:1370 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSupportChat: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSupportChatElement> & import("react").RefAttributes<HTMLWppIconSupportChatElement>>;
export default WppIconSupportChat;
