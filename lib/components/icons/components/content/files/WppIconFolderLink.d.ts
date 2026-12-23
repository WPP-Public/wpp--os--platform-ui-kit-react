import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFolderLink extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFolderLink extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFolderLink` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFolderLinkElement extends WppElement<Components.WppIconFolderLink> {
    }
}
/**
 * WppIconFolderLink — Folder Link icon (Figma Folder Link).
 *
 * Figma: node 15501:1071 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFolderLink: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFolderLinkElement> & import("react").RefAttributes<HTMLWppIconFolderLinkElement>>;
export default WppIconFolderLink;
