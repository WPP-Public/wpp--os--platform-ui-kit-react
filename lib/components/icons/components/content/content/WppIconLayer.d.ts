import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLayer extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLayer extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLayer` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLayerElement extends WppElement<Components.WppIconLayer> {
    }
}
/**
 * WppIconLayer — Layer icon (Figma Layer).
 *
 * Figma: node 15501:879 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLayer: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLayerElement> & import("react").RefAttributes<HTMLWppIconLayerElement>>;
export default WppIconLayer;
