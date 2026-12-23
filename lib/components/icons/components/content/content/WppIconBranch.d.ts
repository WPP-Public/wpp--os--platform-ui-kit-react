import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBranch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBranch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBranch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBranchElement extends WppElement<Components.WppIconBranch> {
    }
}
/**
 * WppIconBranch — Branch icon (Figma Branch).
 *
 * Figma: node 15501:928 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBranch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBranchElement> & import("react").RefAttributes<HTMLWppIconBranchElement>>;
export default WppIconBranch;
