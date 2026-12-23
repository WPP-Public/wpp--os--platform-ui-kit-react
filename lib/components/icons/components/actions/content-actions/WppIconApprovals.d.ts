import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconApprovals extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconApprovals extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconApprovals` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconApprovalsElement extends WppElement<Components.WppIconApprovals> {
    }
}
/**
 * WppIconApprovals — Approvals icon (Figma Approvals).
 *
 * Figma: node 15501:1795 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconApprovals: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconApprovalsElement> & import("react").RefAttributes<HTMLWppIconApprovalsElement>>;
export default WppIconApprovals;
