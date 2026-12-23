import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCut extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCut extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCut` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCutElement extends WppElement<Components.WppIconCut> {
    }
}
/**
 * WppIconCut — Cut icon (Figma Cut).
 *
 * Figma: node 15501:1865 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCut: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCutElement> & import("react").RefAttributes<HTMLWppIconCutElement>>;
export default WppIconCut;
