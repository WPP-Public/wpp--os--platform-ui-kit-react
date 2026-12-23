import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUser extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUser extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUser` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUserElement extends WppElement<Components.WppIconUser> {
    }
}
/**
 * WppIconUser — User icon (Figma User).
 *
 * Figma: node 15501:181 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUser: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUserElement> & import("react").RefAttributes<HTMLWppIconUserElement>>;
export default WppIconUser;
