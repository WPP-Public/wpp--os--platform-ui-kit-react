import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderTopBottomDouble extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderTopBottomDouble extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderTopBottomDouble` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderTopBottomDoubleElement extends WppElement<Components.WppIconBorderTopBottomDouble> {
    }
}
/**
 * WppIconBorderTopBottomDouble — Side=Top+Bottom Double icon (Figma Side=Top+Bottom Double).
 *
 * Figma: node 15501:729 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderTopBottomDouble: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderTopBottomDoubleElement> & import("react").RefAttributes<HTMLWppIconBorderTopBottomDoubleElement>>;
export default WppIconBorderTopBottomDouble;
