import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRemoveCircle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRemoveCircle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRemoveCircle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRemoveCircleElement extends WppElement<Components.WppIconRemoveCircle> {
    }
}
/**
 * WppIconRemoveCircle — Remove Circle / Minus / Delete / Dismiss / Reject / Clear icon.
 *
 * Figma: node 15501:1765 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRemoveCircle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRemoveCircleElement> & import("react").RefAttributes<HTMLWppIconRemoveCircleElement>>;
export default WppIconRemoveCircle;
