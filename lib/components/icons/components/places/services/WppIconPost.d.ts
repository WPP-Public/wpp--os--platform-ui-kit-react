import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPost extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPost extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPost` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPostElement extends WppElement<Components.WppIconPost> {
    }
}
/**
 * WppIconPost — Mail (instance, cell label Post) icon (Figma Mail (instance, cell label Post)).
 *
 * Figma: node 18360:245 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPost: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPostElement> & import("react").RefAttributes<HTMLWppIconPostElement>>;
export default WppIconPost;
