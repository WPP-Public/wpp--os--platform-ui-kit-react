import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconZoomIn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconZoomIn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconZoomIn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconZoomInElement extends WppElement<Components.WppIconZoomIn> {
    }
}
/**
 * WppIconZoomIn — State=In (Zoom) icon (Figma State=In (Zoom)).
 *
 * Figma: node 15501:1903 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconZoomIn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconZoomInElement> & import("react").RefAttributes<HTMLWppIconZoomInElement>>;
export default WppIconZoomIn;
