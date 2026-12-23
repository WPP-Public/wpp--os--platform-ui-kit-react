import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTextAlignmentDistribute extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTextAlignmentDistribute extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTextAlignmentDistribute` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextAlignmentDistributeElement extends WppElement<Components.WppIconTextAlignmentDistribute> {
    }
}
/**
 * WppIconTextAlignmentDistribute — Type=Distribute icon (Figma Type=Distribute).
 *
 * Figma: node 15501:672 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTextAlignmentDistribute: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextAlignmentDistributeElement> & import("react").RefAttributes<HTMLWppIconTextAlignmentDistributeElement>>;
export default WppIconTextAlignmentDistribute;
