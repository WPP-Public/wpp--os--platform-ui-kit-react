import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDocumentError extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDocumentError extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDocumentError` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDocumentErrorElement extends WppElement<Components.WppIconDocumentError> {
    }
}
/**
 * WppIconDocumentError — Document Error icon (Figma Document Error).
 *
 * Figma: node 15501:1025 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDocumentError: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDocumentErrorElement> & import("react").RefAttributes<HTMLWppIconDocumentErrorElement>>;
export default WppIconDocumentError;
