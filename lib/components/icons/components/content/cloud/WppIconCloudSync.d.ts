import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCloudSync extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCloudSync extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCloudSync` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCloudSyncElement extends WppElement<Components.WppIconCloudSync> {
    }
}
/**
 * WppIconCloudSync — Cloud Sync icon (Figma Cloud Sync).
 *
 * Figma: node 15501:1197 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCloudSync: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCloudSyncElement> & import("react").RefAttributes<HTMLWppIconCloudSyncElement>>;
export default WppIconCloudSync;
