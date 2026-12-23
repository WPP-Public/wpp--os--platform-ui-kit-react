import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDocumentBlocked extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDocumentBlocked extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDocumentBlocked` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDocumentBlockedElement extends WppElement<Components.WppIconDocumentBlocked> {
    }
}
/**
 * WppIconDocumentBlocked — Document Blocked icon (Figma Document Blocked).
 *
 * Figma: node 15501:1029 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDocumentBlocked: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDocumentBlockedElement> & import("react").RefAttributes<HTMLWppIconDocumentBlockedElement>>;
export default WppIconDocumentBlocked;
