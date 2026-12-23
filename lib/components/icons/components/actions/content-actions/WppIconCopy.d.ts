import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCopy extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCopy extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCopy` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCopyElement extends WppElement<Components.WppIconCopy> {
    }
}
/**
 * WppIconCopy — Copy icon (Figma Copy).
 *
 * Figma: node 15501:1648 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCopy: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCopyElement> & import("react").RefAttributes<HTMLWppIconCopyElement>>;
export default WppIconCopy;
