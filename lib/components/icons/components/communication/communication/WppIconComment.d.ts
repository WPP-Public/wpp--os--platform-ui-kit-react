import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconComment extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconComment extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconComment` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCommentElement extends WppElement<Components.WppIconComment> {
    }
}
/**
 * WppIconComment — Comment, State=On icon (Figma Comment, State=On).
 *
 * Figma: node 15501:1488 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconComment: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCommentElement> & import("react").RefAttributes<HTMLWppIconCommentElement>>;
export default WppIconComment;
