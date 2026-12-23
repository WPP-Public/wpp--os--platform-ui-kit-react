import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNavigationMenu extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNavigationMenu extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNavigationMenu` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNavigationMenuElement extends WppElement<Components.WppIconNavigationMenu> {
    }
}
/**
 * WppIconNavigationMenu — three-line hamburger/navigation menu icon.
 *
 * Figma: node 15501:123 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: System / Menu
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNavigationMenu: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNavigationMenuElement> & import("react").RefAttributes<HTMLWppIconNavigationMenuElement>>;
export default WppIconNavigationMenu;
