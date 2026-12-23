import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFolderBlocked extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFolderBlocked extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFolderBlocked` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFolderBlockedElement extends WppElement<Components.WppIconFolderBlocked> {
    }
}
/**
 * WppIconFolderBlocked — Folder Blocked icon (Figma Folder Blocked).
 *
 * Figma: node 15501:1063 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFolderBlocked: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFolderBlockedElement> & import("react").RefAttributes<HTMLWppIconFolderBlockedElement>>;
export default WppIconFolderBlocked;
