import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCommentOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCommentOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCommentOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCommentOffElement extends WppElement<Components.WppIconCommentOff> {
    }
}
/**
 * WppIconCommentOff — Comment, State=Off icon (Figma Comment, State=Off).
 *
 * Figma: node 15501:1490 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCommentOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCommentOffElement> & import("react").RefAttributes<HTMLWppIconCommentOffElement>>;
export default WppIconCommentOff;
