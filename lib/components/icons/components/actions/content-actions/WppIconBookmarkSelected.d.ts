import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBookmarkSelected extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBookmarkSelected extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBookmarkSelected` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookmarkSelectedElement extends WppElement<Components.WppIconBookmarkSelected> {
    }
}
/**
 * WppIconBookmarkSelected — Selected=On (Bookmark) icon (Figma Selected=On (Bookmark)).
 *
 * Figma: node 15501:1943 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBookmarkSelected: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookmarkSelectedElement> & import("react").RefAttributes<HTMLWppIconBookmarkSelectedElement>>;
export default WppIconBookmarkSelected;
