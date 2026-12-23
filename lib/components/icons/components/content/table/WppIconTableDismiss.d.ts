import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableDismiss extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableDismiss extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableDismiss` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableDismissElement extends WppElement<Components.WppIconTableDismiss> {
    }
}
/**
 * WppIconTableDismiss — Table Dismiss icon (Figma Table Dismiss).
 *
 * Figma: node 15501:1183 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableDismiss: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTableDismissElement> & import("react").RefAttributes<HTMLWppIconTableDismissElement>>;
export default WppIconTableDismiss;
