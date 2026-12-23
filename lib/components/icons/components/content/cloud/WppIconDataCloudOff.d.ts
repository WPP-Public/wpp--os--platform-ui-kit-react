import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataCloudOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataCloudOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataCloudOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataCloudOffElement extends WppElement<Components.WppIconDataCloudOff> {
    }
}
/**
 * WppIconDataCloudOff — Cloud Data, State=Off icon (Figma Cloud Data, State=Off).
 *
 * Figma: node 15501:1335 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataCloudOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataCloudOffElement> & import("react").RefAttributes<HTMLWppIconDataCloudOffElement>>;
export default WppIconDataCloudOff;
