import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSupermarket extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSupermarket extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSupermarket` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSupermarketElement extends WppElement<Components.WppIconSupermarket> {
    }
}
/**
 * WppIconSupermarket — Supermarket icon (Figma Supermarket).
 *
 * Figma: node 18278:578 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSupermarket: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSupermarketElement> & import("react").RefAttributes<HTMLWppIconSupermarketElement>>;
export default WppIconSupermarket;
