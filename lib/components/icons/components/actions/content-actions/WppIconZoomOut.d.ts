import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconZoomOut extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconZoomOut extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconZoomOut` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconZoomOutElement extends WppElement<Components.WppIconZoomOut> {
    }
}
/**
 * WppIconZoomOut — State=Out (Zoom) icon (Figma State=Out (Zoom)).
 *
 * Figma: node 15501:1905 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconZoomOut: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconZoomOutElement> & import("react").RefAttributes<HTMLWppIconZoomOutElement>>;
export default WppIconZoomOut;
