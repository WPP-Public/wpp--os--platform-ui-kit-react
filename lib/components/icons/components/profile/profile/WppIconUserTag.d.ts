import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUserTag extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUserTag extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUserTag` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUserTagElement extends WppElement<Components.WppIconUserTag> {
    }
}
/**
 * WppIconUserTag — User Tag icon (Figma User Tag).
 *
 * Figma: node 15501:232 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUserTag: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUserTagElement> & import("react").RefAttributes<HTMLWppIconUserTagElement>>;
export default WppIconUserTag;
