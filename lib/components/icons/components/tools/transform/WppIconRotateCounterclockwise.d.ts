import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRotateCounterclockwise extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRotateCounterclockwise extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRotateCounterclockwise` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRotateCounterclockwiseElement extends WppElement<Components.WppIconRotateCounterclockwise> {
    }
}
/**
 * WppIconRotateCounterclockwise — Type=Counterclockwise icon (Figma Type=Counterclockwise).
 *
 * Figma: node 15501:781 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRotateCounterclockwise: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRotateCounterclockwiseElement> & import("react").RefAttributes<HTMLWppIconRotateCounterclockwiseElement>>;
export default WppIconRotateCounterclockwise;
