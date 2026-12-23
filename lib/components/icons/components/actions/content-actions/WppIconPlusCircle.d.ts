import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPlusCircle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPlusCircle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPlusCircle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPlusCircleElement extends WppElement<Components.WppIconPlusCircle> {
    }
}
/**
 * WppIconPlusCircle — Plus Circle icon (Figma Add Circle: a second name for `WppIconAddCircle`'s artwork).
 *
 * Figma: node 15501:1751 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPlusCircle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPlusCircleElement> & import("react").RefAttributes<HTMLWppIconPlusCircleElement>>;
export default WppIconPlusCircle;
