import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSidebar extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSidebar extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSidebar` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSidebarElement extends WppElement<Components.WppIconSidebar> {
    }
}
/**
 * WppIconSidebar — Sidebar icon (Figma Sidebar).
 *
 * Figma: node 30471:1796 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSidebar: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSidebarElement> & import("react").RefAttributes<HTMLWppIconSidebarElement>>;
export default WppIconSidebar;
