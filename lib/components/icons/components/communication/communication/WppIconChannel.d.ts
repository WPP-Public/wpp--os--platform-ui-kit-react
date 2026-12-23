import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconChannel extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconChannel extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconChannel` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconChannelElement extends WppElement<Components.WppIconChannel> {
    }
}
/**
 * WppIconChannel — Channel icon (Figma Channel).
 *
 * Figma: node 15501:1436 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconChannel: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconChannelElement> & import("react").RefAttributes<HTMLWppIconChannelElement>>;
export default WppIconChannel;
