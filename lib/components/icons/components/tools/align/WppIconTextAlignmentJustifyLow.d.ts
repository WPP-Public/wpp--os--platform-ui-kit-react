import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTextAlignmentJustifyLow extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTextAlignmentJustifyLow extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTextAlignmentJustifyLow` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextAlignmentJustifyLowElement extends WppElement<Components.WppIconTextAlignmentJustifyLow> {
    }
}
/**
 * WppIconTextAlignmentJustifyLow — Type=Justify Low icon (Figma Type=Justify Low).
 *
 * Figma: node 15501:670 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTextAlignmentJustifyLow: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextAlignmentJustifyLowElement> & import("react").RefAttributes<HTMLWppIconTextAlignmentJustifyLowElement>>;
export default WppIconTextAlignmentJustifyLow;
