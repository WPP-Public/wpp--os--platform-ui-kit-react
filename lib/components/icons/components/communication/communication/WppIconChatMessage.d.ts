import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconChatMessage extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconChatMessage extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconChatMessage` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconChatMessageElement extends WppElement<Components.WppIconChatMessage> {
    }
}
/**
 * WppIconChatMessage — Chat Message, State=On icon (Figma Chat Message, State=On).
 *
 * Figma: node 15501:1499 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconChatMessage: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconChatMessageElement> & import("react").RefAttributes<HTMLWppIconChatMessageElement>>;
export default WppIconChatMessage;
