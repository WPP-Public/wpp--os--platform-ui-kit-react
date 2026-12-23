import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCloudUpload extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCloudUpload extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCloudUpload` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCloudUploadElement extends WppElement<Components.WppIconCloudUpload> {
    }
}
/**
 * WppIconCloudUpload — Cloud Upload icon (Figma Cloud Upload).
 *
 * Figma: node 15501:1193 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCloudUpload: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCloudUploadElement> & import("react").RefAttributes<HTMLWppIconCloudUploadElement>>;
export default WppIconCloudUpload;
