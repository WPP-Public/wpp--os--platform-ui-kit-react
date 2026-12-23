import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTextAlignmentCenter extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTextAlignmentCenter extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTextAlignmentCenter` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextAlignmentCenterElement extends WppElement<Components.WppIconTextAlignmentCenter> {
    }
}
/**
 * WppIconTextAlignmentCenter — Type=Center icon (Figma Type=Center).
 *
 * Figma: node 15501:664 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTextAlignmentCenter: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextAlignmentCenterElement> & import("react").RefAttributes<HTMLWppIconTextAlignmentCenterElement>>;
export default WppIconTextAlignmentCenter;
