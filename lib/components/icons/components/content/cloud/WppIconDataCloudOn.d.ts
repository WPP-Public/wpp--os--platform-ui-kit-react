import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataCloudOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataCloudOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataCloudOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataCloudOnElement extends WppElement<Components.WppIconDataCloudOn> {
    }
}
/**
 * WppIconDataCloudOn — Cloud Data, State=On icon (Figma Cloud Data, State=On).
 *
 * Figma: node 15501:1333 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataCloudOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataCloudOnElement> & import("react").RefAttributes<HTMLWppIconDataCloudOnElement>>;
export default WppIconDataCloudOn;
