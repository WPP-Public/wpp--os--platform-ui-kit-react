import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconChatMessageNew extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconChatMessageNew extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconChatMessageNew` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconChatMessageNewElement extends WppElement<Components.WppIconChatMessageNew> {
    }
}
/**
 * WppIconChatMessageNew — Chat message with a new-item dot (Figma Chat Message, State=New).
 *
 * Figma: node 25495:84 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconChatMessageNew: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconChatMessageNewElement> & import("react").RefAttributes<HTMLWppIconChatMessageNewElement>>;
export default WppIconChatMessageNew;
