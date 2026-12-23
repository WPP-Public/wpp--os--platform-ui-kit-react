import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDrag extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDrag extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDrag` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDragElement extends WppElement<Components.WppIconDrag> {
    }
}
/**
 * WppIconDrag - Drag / Move / Replace / Reorder icon: two columns of three dots.
 *
 * Figma: node 15501:1681 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDrag: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDragElement> & import("react").RefAttributes<HTMLWppIconDragElement>>;
export default WppIconDrag;
