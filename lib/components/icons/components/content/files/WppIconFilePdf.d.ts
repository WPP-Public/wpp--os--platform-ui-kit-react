import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFilePdf extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFilePdf extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFilePdf` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFilePdfElement extends WppElement<Components.WppIconFilePdf> {
    }
}
/**
 * WppIconFilePdf — PDF icon (Figma PDF).
 *
 * Figma: node 15501:1005 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFilePdf: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFilePdfElement> & import("react").RefAttributes<HTMLWppIconFilePdfElement>>;
export default WppIconFilePdf;
