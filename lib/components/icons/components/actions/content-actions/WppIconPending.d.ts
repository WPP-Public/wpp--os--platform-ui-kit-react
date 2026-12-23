import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPending extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPending extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPending` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPendingElement extends WppElement<Components.WppIconPending> {
    }
}
/**
 * WppIconPending — Pending icon (Figma Pending).
 *
 * Figma: node 15501:1807 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPending: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPendingElement> & import("react").RefAttributes<HTMLWppIconPendingElement>>;
export default WppIconPending;
