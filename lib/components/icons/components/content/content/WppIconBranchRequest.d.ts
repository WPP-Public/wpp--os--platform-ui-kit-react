import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBranchRequest extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBranchRequest extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBranchRequest` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBranchRequestElement extends WppElement<Components.WppIconBranchRequest> {
    }
}
/**
 * WppIconBranchRequest — Branch Request icon (Figma Branch Request).
 *
 * Figma: node 20537:291 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBranchRequest: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBranchRequestElement> & import("react").RefAttributes<HTMLWppIconBranchRequestElement>>;
export default WppIconBranchRequest;
