import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconChatMessageOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconChatMessageOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconChatMessageOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconChatMessageOffElement extends WppElement<Components.WppIconChatMessageOff> {
    }
}
/**
 * WppIconChatMessageOff — Chat Message, State=Off icon (Figma Chat Message, State=Off).
 *
 * Figma: node 15501:1501 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconChatMessageOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconChatMessageOffElement> & import("react").RefAttributes<HTMLWppIconChatMessageOffElement>>;
export default WppIconChatMessageOff;
