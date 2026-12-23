import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUpload extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUpload extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUpload` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUploadElement extends WppElement<Components.WppIconUpload> {
    }
}
/**
 * WppIconUpload — Upload / Import icon.
 *
 * Figma: node 15501:1609 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUpload: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUploadElement> & import("react").RefAttributes<HTMLWppIconUploadElement>>;
export default WppIconUpload;
