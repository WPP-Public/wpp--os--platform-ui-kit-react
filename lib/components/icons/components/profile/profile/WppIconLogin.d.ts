import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLogin extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLogin extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLogin` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLoginElement extends WppElement<Components.WppIconLogin> {
    }
}
/**
 * WppIconLogin — Login icon (Figma Login).
 *
 * Figma: node 15501:185 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLogin: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLoginElement> & import("react").RefAttributes<HTMLWppIconLoginElement>>;
export default WppIconLogin;
