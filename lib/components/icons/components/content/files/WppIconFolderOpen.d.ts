import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFolderOpen extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFolderOpen extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFolderOpen` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFolderOpenElement extends WppElement<Components.WppIconFolderOpen> {
    }
}
/**
 * WppIconFolderOpen — Folder Open icon (Figma Folder Open).
 *
 * Figma: node 15501:1059 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFolderOpen: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFolderOpenElement> & import("react").RefAttributes<HTMLWppIconFolderOpenElement>>;
export default WppIconFolderOpen;
