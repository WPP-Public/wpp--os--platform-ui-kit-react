import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTextAlignmentDistributeVertical extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTextAlignmentDistributeVertical extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTextAlignmentDistributeVertical` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextAlignmentDistributeVerticalElement extends WppElement<Components.WppIconTextAlignmentDistributeVertical> {
    }
}
/**
 * WppIconTextAlignmentDistributeVertical — Type=Distribute Vertical icon (Figma Type=Distribute Vertical).
 *
 * Figma: node 15501:676 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTextAlignmentDistributeVertical: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextAlignmentDistributeVerticalElement> & import("react").RefAttributes<HTMLWppIconTextAlignmentDistributeVerticalElement>>;
export default WppIconTextAlignmentDistributeVertical;
