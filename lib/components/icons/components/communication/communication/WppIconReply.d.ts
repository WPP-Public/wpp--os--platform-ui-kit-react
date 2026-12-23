import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconReply extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconReply extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconReply` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconReplyElement extends WppElement<Components.WppIconReply> {
    }
}
/**
 * WppIconReply — Reply icon (Figma Reply).
 *
 * Figma: node 15501:1411 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconReply: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconReplyElement> & import("react").RefAttributes<HTMLWppIconReplyElement>>;
export default WppIconReply;
