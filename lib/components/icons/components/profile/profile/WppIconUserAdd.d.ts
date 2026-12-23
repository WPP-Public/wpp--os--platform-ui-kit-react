import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUserAdd extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUserAdd extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUserAdd` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUserAddElement extends WppElement<Components.WppIconUserAdd> {
    }
}
/**
 * WppIconUserAdd — User Add icon (Figma User Add).
 *
 * Figma: node 15501:207 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUserAdd: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUserAddElement> & import("react").RefAttributes<HTMLWppIconUserAddElement>>;
export default WppIconUserAdd;
