import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTag extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTag extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTag` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTagElement extends WppElement<Components.WppIconTag> {
    }
}
/**
 * WppIconTag — Tag icon (Figma Tag).
 *
 * Figma: node 25627:63 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTag: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTagElement> & import("react").RefAttributes<HTMLWppIconTagElement>>;
export default WppIconTag;
