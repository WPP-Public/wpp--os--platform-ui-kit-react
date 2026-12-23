import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBookmarkAdd extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBookmarkAdd extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBookmarkAdd` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookmarkAddElement extends WppElement<Components.WppIconBookmarkAdd> {
    }
}
/**
 * WppIconBookmarkAdd — Bookmark Add icon (Figma Bookmark Add).
 *
 * Figma: node 15501:1717 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBookmarkAdd: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookmarkAddElement> & import("react").RefAttributes<HTMLWppIconBookmarkAddElement>>;
export default WppIconBookmarkAdd;
