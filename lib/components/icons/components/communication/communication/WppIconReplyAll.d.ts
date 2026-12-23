import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconReplyAll extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconReplyAll extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconReplyAll` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconReplyAllElement extends WppElement<Components.WppIconReplyAll> {
    }
}
/**
 * WppIconReplyAll — Reply All icon (Figma Reply All).
 *
 * Figma: node 15501:1415 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconReplyAll: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconReplyAllElement> & import("react").RefAttributes<HTMLWppIconReplyAllElement>>;
export default WppIconReplyAll;
