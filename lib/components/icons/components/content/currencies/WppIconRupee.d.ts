import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRupee extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRupee extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRupee` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRupeeElement extends WppElement<Components.WppIconRupee> {
    }
}
/**
 * WppIconRupee — Rupee icon (Figma Rupee).
 *
 * Figma: node 16344:1964 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRupee: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRupeeElement> & import("react").RefAttributes<HTMLWppIconRupeeElement>>;
export default WppIconRupee;
