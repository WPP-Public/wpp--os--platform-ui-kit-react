import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconExtension extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconExtension extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconExtension` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconExtensionElement extends WppElement<Components.WppIconExtension> {
    }
}
/**
 * WppIconExtension — Extension icon (Figma Extension).
 *
 * Figma: node 15501:290 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconExtension: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconExtensionElement> & import("react").RefAttributes<HTMLWppIconExtensionElement>>;
export default WppIconExtension;
