import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCloudDismiss extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCloudDismiss extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCloudDismiss` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCloudDismissElement extends WppElement<Components.WppIconCloudDismiss> {
    }
}
/**
 * WppIconCloudDismiss — Cloud Dismiss icon (Figma Cloud Dismiss).
 *
 * Figma: node 15501:1205 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCloudDismiss: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCloudDismissElement> & import("react").RefAttributes<HTMLWppIconCloudDismissElement>>;
export default WppIconCloudDismiss;
