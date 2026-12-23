import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTextAlignmentLeft extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTextAlignmentLeft extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTextAlignmentLeft` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextAlignmentLeftElement extends WppElement<Components.WppIconTextAlignmentLeft> {
    }
}
/**
 * WppIconTextAlignmentLeft — Type=Left icon (Figma Type=Left).
 *
 * Figma: node 15501:662 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTextAlignmentLeft: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextAlignmentLeftElement> & import("react").RefAttributes<HTMLWppIconTextAlignmentLeftElement>>;
export default WppIconTextAlignmentLeft;
