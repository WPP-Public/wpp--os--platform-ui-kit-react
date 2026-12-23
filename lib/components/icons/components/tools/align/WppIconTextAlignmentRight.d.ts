import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTextAlignmentRight extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTextAlignmentRight extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTextAlignmentRight` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextAlignmentRightElement extends WppElement<Components.WppIconTextAlignmentRight> {
    }
}
/**
 * WppIconTextAlignmentRight — Type=Right icon (Figma Type=Right).
 *
 * Figma: node 15501:666 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTextAlignmentRight: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextAlignmentRightElement> & import("react").RefAttributes<HTMLWppIconTextAlignmentRightElement>>;
export default WppIconTextAlignmentRight;
