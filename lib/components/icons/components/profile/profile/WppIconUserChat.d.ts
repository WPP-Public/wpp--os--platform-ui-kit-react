import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUserChat extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUserChat extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUserChat` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUserChatElement extends WppElement<Components.WppIconUserChat> {
    }
}
/**
 * WppIconUserChat — User Chat icon (Figma User Chat).
 *
 * Figma: node 15501:203 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUserChat: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUserChatElement> & import("react").RefAttributes<HTMLWppIconUserChatElement>>;
export default WppIconUserChat;
