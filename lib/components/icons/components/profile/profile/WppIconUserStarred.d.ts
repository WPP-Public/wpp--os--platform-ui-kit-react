import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUserStarred extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUserStarred extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUserStarred` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUserStarredElement extends WppElement<Components.WppIconUserStarred> {
    }
}
/**
 * WppIconUserStarred — User Stared icon (Figma User Stared).
 *
 * Figma: node 15501:236 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUserStarred: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUserStarredElement> & import("react").RefAttributes<HTMLWppIconUserStarredElement>>;
export default WppIconUserStarred;
