import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDocument extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDocument extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDocument` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDocumentElement extends WppElement<Components.WppIconDocument> {
    }
}
/**
 * WppIconDocument - Document / Text file / Page icon.
 *
 * Figma: node 15501:1017 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content / Files
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDocument: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDocumentElement> & import("react").RefAttributes<HTMLWppIconDocumentElement>>;
export default WppIconDocument;
