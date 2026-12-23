import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMailBlocked extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMailBlocked extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMailBlocked` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMailBlockedElement extends WppElement<Components.WppIconMailBlocked> {
    }
}
/**
 * WppIconMailBlocked — Mail Blocked icon (Figma Mail Blocked).
 *
 * Figma: node 15501:1403 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMailBlocked: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMailBlockedElement> & import("react").RefAttributes<HTMLWppIconMailBlockedElement>>;
export default WppIconMailBlocked;
