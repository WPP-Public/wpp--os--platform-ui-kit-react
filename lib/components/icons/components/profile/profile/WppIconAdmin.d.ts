import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAdmin extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAdmin extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAdmin` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAdminElement extends WppElement<Components.WppIconAdmin> {
    }
}
/**
 * WppIconAdmin — Admin icon (Figma Admin).
 *
 * Figma: node 15501:224 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAdmin: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAdminElement> & import("react").RefAttributes<HTMLWppIconAdminElement>>;
export default WppIconAdmin;
