import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconChatVideo extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconChatVideo extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconChatVideo` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconChatVideoElement extends WppElement<Components.WppIconChatVideo> {
    }
}
/**
 * WppIconChatVideo — Chat Video icon (Figma Chat Video).
 *
 * Figma: node 15501:1366 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconChatVideo: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconChatVideoElement> & import("react").RefAttributes<HTMLWppIconChatVideoElement>>;
export default WppIconChatVideo;
