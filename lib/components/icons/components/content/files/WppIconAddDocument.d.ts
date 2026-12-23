import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAddDocument extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAddDocument extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAddDocument` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAddDocumentElement extends WppElement<Components.WppIconAddDocument> {
    }
}
/**
 * WppIconAddDocument — Add Document icon (Figma Add Document).
 *
 * Figma: node 15501:1021 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAddDocument: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAddDocumentElement> & import("react").RefAttributes<HTMLWppIconAddDocumentElement>>;
export default WppIconAddDocument;
