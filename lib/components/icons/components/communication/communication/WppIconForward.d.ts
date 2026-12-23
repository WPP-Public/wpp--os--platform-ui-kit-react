import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconForward extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconForward extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconForward` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconForwardElement extends WppElement<Components.WppIconForward> {
    }
}
/**
 * WppIconForward — Forward icon (Figma Forward).
 *
 * Figma: node 15501:1513 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconForward: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconForwardElement> & import("react").RefAttributes<HTMLWppIconForwardElement>>;
export default WppIconForward;
