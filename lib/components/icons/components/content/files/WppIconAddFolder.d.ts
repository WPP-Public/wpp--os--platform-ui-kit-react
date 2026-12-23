import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAddFolder extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAddFolder extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAddFolder` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAddFolderElement extends WppElement<Components.WppIconAddFolder> {
    }
}
/**
 * WppIconAddFolder — Add Folder icon (Figma Add Folder).
 *
 * Figma: node 15501:1067 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAddFolder: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAddFolderElement> & import("react").RefAttributes<HTMLWppIconAddFolderElement>>;
export default WppIconAddFolder;
