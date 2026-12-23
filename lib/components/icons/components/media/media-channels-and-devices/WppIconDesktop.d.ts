import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDesktop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDesktop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDesktop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDesktopElement extends WppElement<Components.WppIconDesktop> {
    }
}
/**
 * WppIconDesktop — Desktop icon (Figma Desktop).
 *
 * Figma: node 16344:1969 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDesktop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDesktopElement> & import("react").RefAttributes<HTMLWppIconDesktopElement>>;
export default WppIconDesktop;
