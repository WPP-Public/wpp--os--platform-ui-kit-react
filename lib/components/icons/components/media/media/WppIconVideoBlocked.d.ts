import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconVideoBlocked extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconVideoBlocked extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconVideoBlocked` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconVideoBlockedElement extends WppElement<Components.WppIconVideoBlocked> {
    }
}
/**
 * WppIconVideoBlocked — Video Blocked icon (Figma Video Blocked).
 *
 * Figma: node 15501:384 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconVideoBlocked: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconVideoBlockedElement> & import("react").RefAttributes<HTMLWppIconVideoBlockedElement>>;
export default WppIconVideoBlocked;
