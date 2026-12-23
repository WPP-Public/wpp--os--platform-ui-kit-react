import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAccessibility extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAccessibility extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAccessibility` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAccessibilityElement extends WppElement<Components.WppIconAccessibility> {
    }
}
/**
 * WppIconAccessibility — Accessibility icon (Figma Accessibility).
 *
 * Figma: node 15501:908 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAccessibility: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAccessibilityElement> & import("react").RefAttributes<HTMLWppIconAccessibilityElement>>;
export default WppIconAccessibility;
