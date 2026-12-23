import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTextAlignmentJustify extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTextAlignmentJustify extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTextAlignmentJustify` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextAlignmentJustifyElement extends WppElement<Components.WppIconTextAlignmentJustify> {
    }
}
/**
 * WppIconTextAlignmentJustify — Type=Justify icon (Figma Type=Justify).
 *
 * Figma: node 15501:668 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTextAlignmentJustify: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextAlignmentJustifyElement> & import("react").RefAttributes<HTMLWppIconTextAlignmentJustifyElement>>;
export default WppIconTextAlignmentJustify;
