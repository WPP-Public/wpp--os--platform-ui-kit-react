import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconColumnsTwo extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconColumnsTwo extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconColumnsTwo` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconColumnsTwoElement extends WppElement<Components.WppIconColumnsTwo> {
    }
}
/**
 * WppIconColumnsTwo — Amount=2 icon (Figma Amount=2).
 *
 * Figma: node 21089:901 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconColumnsTwo: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconColumnsTwoElement> & import("react").RefAttributes<HTMLWppIconColumnsTwoElement>>;
export default WppIconColumnsTwo;
