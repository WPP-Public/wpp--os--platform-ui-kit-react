import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBranchReview extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBranchReview extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBranchReview` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBranchReviewElement extends WppElement<Components.WppIconBranchReview> {
    }
}
/**
 * WppIconBranchReview — Branch Review icon (Figma Branch Review).
 *
 * Figma: node 20568:837 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBranchReview: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBranchReviewElement> & import("react").RefAttributes<HTMLWppIconBranchReviewElement>>;
export default WppIconBranchReview;
