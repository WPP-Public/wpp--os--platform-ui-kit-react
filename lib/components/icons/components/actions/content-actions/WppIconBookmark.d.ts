import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBookmark extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBookmark extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBookmark` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookmarkElement extends WppElement<Components.WppIconBookmark> {
    }
}
/**
 * WppIconBookmark — Selected=Off (Bookmark) icon (Figma Selected=Off (Bookmark)).
 *
 * Figma: node 15501:1941 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBookmark: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookmarkElement> & import("react").RefAttributes<HTMLWppIconBookmarkElement>>;
export default WppIconBookmark;
