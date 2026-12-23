import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFolder extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFolder extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFolder` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFolderElement extends WppElement<Components.WppIconFolder> {
    }
}
/**
 * WppIconFolder — Folder icon (Figma Folder).
 *
 * Figma: node 15501:1055 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFolder: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFolderElement> & import("react").RefAttributes<HTMLWppIconFolderElement>>;
export default WppIconFolder;
