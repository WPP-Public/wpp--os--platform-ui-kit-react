import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMicBlocked extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMicBlocked extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMicBlocked` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMicBlockedElement extends WppElement<Components.WppIconMicBlocked> {
    }
}
/**
 * WppIconMicBlocked — Mic Blocked icon (Figma Mic Blocked).
 *
 * Figma: node 15501:380 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMicBlocked: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMicBlockedElement> & import("react").RefAttributes<HTMLWppIconMicBlockedElement>>;
export default WppIconMicBlocked;
