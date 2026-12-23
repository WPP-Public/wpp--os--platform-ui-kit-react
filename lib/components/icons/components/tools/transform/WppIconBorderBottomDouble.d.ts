import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderBottomDouble extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderBottomDouble extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderBottomDouble` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderBottomDoubleElement extends WppElement<Components.WppIconBorderBottomDouble> {
    }
}
/**
 * WppIconBorderBottomDouble — Side=Bottom Double icon (Figma Side=Bottom Double).
 *
 * Figma: node 15501:731 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderBottomDouble: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderBottomDoubleElement> & import("react").RefAttributes<HTMLWppIconBorderBottomDoubleElement>>;
export default WppIconBorderBottomDouble;
