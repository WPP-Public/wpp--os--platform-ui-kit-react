import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShieldError extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShieldError extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShieldError` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShieldErrorElement extends WppElement<Components.WppIconShieldError> {
    }
}
/**
 * WppIconShieldError — Shield Error icon (Figma Shield Error).
 *
 * Figma: node 15501:949 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShieldError: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShieldErrorElement> & import("react").RefAttributes<HTMLWppIconShieldErrorElement>>;
export default WppIconShieldError;
