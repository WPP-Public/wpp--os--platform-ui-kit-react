import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHash extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHash extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHash` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHashElement extends WppElement<Components.WppIconHash> {
    }
}
/**
 * WppIconHash — Hash icon (Figma Hash).
 *
 * Figma: node 15501:940 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHash: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHashElement> & import("react").RefAttributes<HTMLWppIconHashElement>>;
export default WppIconHash;
