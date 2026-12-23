import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAppFolder extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAppFolder extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAppFolder` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAppFolderElement extends WppElement<Components.WppIconAppFolder> {
    }
}
/**
 * WppIconAppFolder — App Folder icon (Figma App Folder).
 *
 * Figma: node 15501:1075 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAppFolder: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAppFolderElement> & import("react").RefAttributes<HTMLWppIconAppFolderElement>>;
export default WppIconAppFolder;
