import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUserBlock extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUserBlock extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUserBlock` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUserBlockElement extends WppElement<Components.WppIconUserBlock> {
    }
}
/**
 * WppIconUserBlock — User Block icon (Figma User Block).
 *
 * Figma: node 15501:211 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUserBlock: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUserBlockElement> & import("react").RefAttributes<HTMLWppIconUserBlockElement>>;
export default WppIconUserBlock;
