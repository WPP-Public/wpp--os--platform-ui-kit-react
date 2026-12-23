import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTablet extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTablet extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTablet` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTabletElement extends WppElement<Components.WppIconTablet> {
    }
}
/**
 * WppIconTablet — Tablet icon (Figma Tablet).
 *
 * Figma: node 16344:1971 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTablet: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTabletElement> & import("react").RefAttributes<HTMLWppIconTabletElement>>;
export default WppIconTablet;
