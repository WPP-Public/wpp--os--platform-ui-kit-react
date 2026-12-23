import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFileCss extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFileCss extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFileCss` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFileCssElement extends WppElement<Components.WppIconFileCss> {
    }
}
/**
 * WppIconFileCss — CSS icon (Figma CSS).
 *
 * Figma: node 15501:1009 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFileCss: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFileCssElement> & import("react").RefAttributes<HTMLWppIconFileCssElement>>;
export default WppIconFileCss;
