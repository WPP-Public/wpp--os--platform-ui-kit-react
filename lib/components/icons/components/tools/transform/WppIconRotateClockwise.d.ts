import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRotateClockwise extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRotateClockwise extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRotateClockwise` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRotateClockwiseElement extends WppElement<Components.WppIconRotateClockwise> {
    }
}
/**
 * WppIconRotateClockwise — Type=Clockwise icon (Figma Type=Clockwise).
 *
 * Figma: node 15501:779 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRotateClockwise: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRotateClockwiseElement> & import("react").RefAttributes<HTMLWppIconRotateClockwiseElement>>;
export default WppIconRotateClockwise;
