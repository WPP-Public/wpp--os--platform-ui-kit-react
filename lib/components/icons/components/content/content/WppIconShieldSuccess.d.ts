import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShieldSuccess extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShieldSuccess extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShieldSuccess` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShieldSuccessElement extends WppElement<Components.WppIconShieldSuccess> {
    }
}
/**
 * WppIconShieldSuccess — Shield Success icon (Figma Shield Success).
 *
 * Figma: node 15501:953 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShieldSuccess: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShieldSuccessElement> & import("react").RefAttributes<HTMLWppIconShieldSuccessElement>>;
export default WppIconShieldSuccess;
