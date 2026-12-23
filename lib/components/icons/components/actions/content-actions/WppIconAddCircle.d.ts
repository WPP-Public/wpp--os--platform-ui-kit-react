import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAddCircle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAddCircle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAddCircle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAddCircleElement extends WppElement<Components.WppIconAddCircle> {
    }
}
/**
 * WppIconAddCircle — Add Circle / Plus Circle / Create / New / Include / Select icon.
 *
 * Figma: node 15501:1751 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAddCircle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAddCircleElement> & import("react").RefAttributes<HTMLWppIconAddCircleElement>>;
export default WppIconAddCircle;
